// Tables : salons privés, avec leurs membres, leurs droits et leur salle.
import * as db from '../core/db.mjs';
import { DAY, now } from '../core/clock.mjs';
import { areSeparated } from './contacts.mjs';
import { takeBackAll } from './furniture.mjs';
import { notify } from './messages.mjs';
import { spendSugar } from './purses.mjs';
import { setting } from './settings.mjs';

export const MAX_MEMBERS = 60, MAX_TABLES = 8;
const PER_PAGE = 20, MAX_ADVERTS = 10, MAX_RESULTS = 50;
const ADVERTS_KEPT_FOR = 7 * DAY;

/** Les clés sont les noms des icônes d'origine. */
export const RIGHTS = {
	EditDescription: 'Editer la présentation',
	ConfirmMember: 'Accepter un nouveau membre',
	DeletePost: 'Supprimer un message du forum',
	PostAd: 'Poster une annonce (avec ses propres sucres)',
	EjectMember: 'Ejecter un membre',
};

export class Table {
	constructor({ games, members, ...line }) {
		Object.assign(this, db.shape(line), { games: games.split(',').map(Number), memberCount: members });
	}
	get isFull() { return this.memberCount >= MAX_MEMBERS; }
	get chatRoom() { return `group_${this.id}`; }
	/** Le fichier des meubles dessine les murs et le sol à partir de ce nombre. */
	get seed() { return this.id * 7919 % 100_000; }
	/** `right` : null pour ce que font tous les membres. */
	allows(member, right = null) {
		return Boolean(member) && !member.isPending
			&& (right === null || member.playerId === this.ownerId || member.rights.includes(right));
	}
}

const select = async (condition, values) => (await db.rows(
	`SELECT game_table.*, (SELECT COUNT(*) FROM table_member WHERE table_id = game_table.id AND NOT is_pending) AS members
	 FROM game_table ${condition}`, values,
)).map(line => new Table(line));

export const findTable = async id => (await select('WHERE id = :id', { id }))[0] ?? null;
export const tablesOf = playerId => select(
	`JOIN table_member AS mine ON mine.table_id = game_table.id AND mine.player_id = :playerId
	 WHERE NOT mine.is_pending ORDER BY mine.joined_at, game_table.id`, { playerId },
);
export const latestTables = page => select('ORDER BY id DESC LIMIT :limit OFFSET :first', { limit: PER_PAGE, first: (page - 1) * PER_PAGE });
export const tablePages = async () => db.pages(await db.count('SELECT COUNT(*) FROM game_table'), PER_PAGE);
export const searchTables = name => select(
	`WHERE lower(name) LIKE :pattern ESCAPE '!' ORDER BY lower(name), id LIMIT :limit`, { pattern: `%${db.like(name)}%`, limit: MAX_RESULTS },
);
/** Annonces récentes, dans un ordre quelconque. */
export const advertisedTables = () => select(
	'WHERE advert_at > :limit ORDER BY random() LIMIT :count', { limit: now() - ADVERTS_KEPT_FOR, count: MAX_ADVERTS },
);

/** `changes` : colonnes et valeurs, comme { name, owner_id }. */
export const saveTable = (id, changes) => db.run(
	`UPDATE game_table SET ${Object.keys(changes).map(name => `${name} = :${name}`).join(', ')} WHERE id = :id`, { ...changes, id },
);
export const resetRanking = (id, games) => saveTable(id, { games: games.join(','), ranking_since: now() });
export const deleteTable = id => db.transaction(async () => {
	await db.run('UPDATE furniture SET table_id = NULL WHERE table_id = :id', { id });
	await db.run('DELETE FROM forum_thread WHERE table_id = :id', { id });
	await db.run('DELETE FROM chat_message WHERE room = :room', { room: `group_${id}` });
	await db.run('DELETE FROM game_table WHERE id = :id', { id });
});

const hydrateMember = member => ({ ...member, rights: member.rights.split(',').filter(right => RIGHTS[right]) });
const selectMembers = async (condition, values) => (await db.shapes(`SELECT * FROM table_member ${condition}`, values)).map(hydrateMember);

export const findMember = async (tableId, playerId) => (
	(await selectMembers('WHERE table_id = :tableId AND player_id = :playerId', { tableId, playerId }))[0] ?? null
);
/** `pending` : les demandes d'entrée, au lieu des membres. */
export const membersOf = (tableId, pending = false) => selectMembers(
	'WHERE table_id = :tableId AND is_pending = :pending ORDER BY joined_at, player_id', { tableId, pending },
);
/** Toutes ses tables, et ses demandes sans réponse : { id de la table : membre } */
export const membershipsOf = async playerId => Object.fromEntries(
	(await selectMembers('WHERE player_id = :playerId', { playerId })).map(member => [member.tableId, member]),
);
export const applicantsOf = tableIds => selectMembers(
	'WHERE is_pending AND table_id = ANY(:tableIds) ORDER BY table_id, joined_at, player_id', { tableIds },
);

const addMember = (tableId, playerId, pending) => db.run(
	`INSERT INTO table_member (table_id, player_id, joined_at, is_pending) VALUES (:tableId, :playerId, :now, :pending)
	 ON CONFLICT DO NOTHING`, { tableId, playerId, pending, now: now() },
);
const saveMember = column => (tableId, playerId, value) => db.run(
	`UPDATE table_member SET ${column} = :value WHERE table_id = :tableId AND player_id = :playerId`, { tableId, playerId, value },
);
export const saveRights = (tableId, playerId, rights) => saveMember('rights')(tableId, playerId, rights.join(','));
export const saveWatchesChat = saveMember('watches_chat');
/** `seat` : comme « 12,4 ». */
export const saveSeat = saveMember('seat');
/** Un joueur qui revient est à la porte de chaque table. */
export const standUp = playerId => db.run(
	'UPDATE table_member SET seat = NULL WHERE player_id = :playerId AND seat IS NOT NULL', { playerId },
);
/** Une fois les meubles déplacés, personne ne sait où sont les places. */
export const clearSeats = tableId => db.run('UPDATE table_member SET seat = NULL WHERE table_id = :tableId', { tableId });

export const hasPlaceFor = async playerId => await db.count(
	'SELECT COUNT(*) FROM table_member WHERE player_id = :playerId', { playerId },
) < MAX_TABLES;

/** Ce qui empêche un joueur d'entrer : « full », « refused » s'il est séparé du propriétaire, « too-many », ou null. */
export async function joinProblem(table, playerId) {
	if (table.isFull) return 'full';
	if (await areSeparated(table.ownerId, playerId)) return 'refused';
	return await hasPlaceFor(playerId) ? null : 'too-many';
}

/** Rend l'id de la table, null sans assez de sucres ou avec trop de tables. */
export const createTable = (ownerId, { name, description, games, acceptsEverybody }) => db.transaction(async () => {
	// Vérifié ici aussi : le joueur a pu envoyer le formulaire plusieurs fois d'un coup.
	if (!await hasPlaceFor(ownerId) || !await spendSugar(ownerId, setting('table_price'))) return null;
	const id = await db.next('table');
	await db.run(
		`INSERT INTO game_table (id, owner_id, name, description, games, accepts_everybody, created_at, ranking_since)
		 VALUES (:id, :ownerId, :name, :description, :games, :acceptsEverybody, :now, :now)`,
		{ id, ownerId, name, description, games: games.join(','), acceptsEverybody, now: now() },
	);
	await addMember(id, ownerId, false);
	return id;
});

const letterData = table => ({ table: table.id, name: table.name });

/** « joined », « pending » quand quelqu'un de la table doit accepter le joueur, ou ce que rend joinProblem(). */
export const joinTable = (table, playerId) => db.transaction(async () => {
	const member = await findMember(table.id, playerId);
	if (member) return member.isPending ? 'pending' : 'joined';
	// Une ligne verrouillée : deux joueurs ne prennent pas la dernière place ensemble.
	await db.run('SELECT 1 FROM game_table WHERE id = :id FOR UPDATE', { id: table.id });
	const current = await findTable(table.id);
	const problem = current ? await joinProblem(current, playerId) : 'full';
	if (problem) return problem;
	await addMember(table.id, playerId, !table.acceptsEverybody);
	if (table.acceptsEverybody) return 'joined';
	await notify('application', table.ownerId, playerId, letterData(table));
	return 'pending';
});

/** Faux quand la table est pleine. */
export const acceptMember = (table, playerId) => db.transaction(async () => {
	await db.run('SELECT 1 FROM game_table WHERE id = :id FOR UPDATE', { id: table.id });
	if ((await findTable(table.id))?.isFull !== false) return false;
	await db.run(
		`UPDATE table_member SET is_pending = false, joined_at = :now WHERE table_id = :id AND player_id = :playerId AND is_pending`,
		{ id: table.id, playerId, now: now() },
	);
	await notify('accepted', playerId, null, letterData(table));
	return true;
});

/** Le joueur part avec ses meubles. Le propriétaire ne peut que supprimer la table. */
export async function removeMember(table, playerId) {
	if (playerId === table.ownerId) return;
	await db.transaction(async () => {
		await takeBackAll(table.id, playerId);
		await db.run('DELETE FROM table_member WHERE table_id = :id AND player_id = :playerId', { id: table.id, playerId });
	});
}
export const invite = (table, from, playerId) => notify('invitation', playerId, from.id, letterData(table));

/**
 * Image d'une table, demandée par le navigateur de chaque visiteur. Texte vide quand l'adresse est refusée : pas sûre, étrange, ou
 * de ce site, dont elle ferait ouvrir une page aux visiteurs.
 */
export function checkLogo(address, siteUri) {
	const host = /^https:\/\/([a-z0-9.-]+)(?::\d+)?\/[^\s"'<>\\]+$/i.exec(address)?.[1];
	const name = text => text.replace(/\.+$/, '').toLowerCase();
	return host && name(host) !== name(new URL(siteUri).hostname) ? address : '';
}

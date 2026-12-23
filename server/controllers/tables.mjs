// Tables. Les adresses d'origine les appellent « groups ».
import { config } from '../config.mjs';
import { keepInks, lengthOf } from '../core/text.mjs';
import { duelsOfTable, tableTallies } from '../game/duels.mjs';
import { countPostsAfter, threadOfTable } from '../game/forums.mjs';
import { GAMES, releasedGames } from '../game/games.mjs';
import { findPlayer, findPlayers } from '../game/players.mjs';
import { findPurse } from '../game/purses.mjs';
import { setting } from '../game/settings.mjs';
import { inksOf } from '../game/shop.mjs';
import {
	MAX_TABLES, advertisedTables, checkLogo, createTable, deleteTable, hasPlaceFor, latestTables, membersOf, removeMember, resetRanking,
	saveTable, searchTables, tablePages, tablesOf,
} from '../game/tables.mjs';
import { memberOf, tableOf } from './access.mjs';

const MIN_NAME = 3, MAX_NAME = 40, MAX_DESCRIPTION = 5000, AVATARS_SHOWN = 10, GAMES_SHOWN = 30;
/** Onglets d'une table, par adresse : vrai s'ils sont réservés aux membres. */
const TABS = {
	description: false, members: false, join: false, chat: true, forum: true, ranking: true, recruit: true, changeGame: true, ad: true,
};

const ownersOf = tables => findPlayers(tables.map(table => table.ownerId));
const selectedGames = form => releasedGames.map(game => game.id).filter(id => form.has(`game_${id}`));
const gamesOf = table => table.games.map(id => GAMES.get(id)).filter(Boolean);

export async function mine(req, res) {
	const rows = await Promise.all((await tablesOf(req.player.id)).map(async table => {
		const tally = (await tableTallies(table.id, table.rankingSince)).find(({ playerId }) => playerId === req.player.id);
		return { table, points: tally?.points ?? null };
	}));
	res.page('table/mine', { rows, max_tables: MAX_TABLES });
}
export async function adverts(req, res) { res.page('table/adverts', { tables: await advertisedTables() }); }
export async function list(req, res) {
	const pages = await tablePages(), page = req.query.page(pages), tables = await latestTables(page);
	res.page('table/list', { tables, owners: await ownersOf(tables), page, pages });
}
export async function search(req, res) {
	const name = req.form.text('name', MAX_NAME), tables = name === '' ? [] : await searchTables(name);
	res.page('table/search', { name, tables, owners: await ownersOf(tables) });
}

export async function createForm(req, res) {
	res.page('table/create', {
		rich: (await findPurse(req.player.id)).boughtSugar >= setting('table_price'),
		place: await hasPlaceFor(req.player.id),
		games: releasedGames,
		inks: await inksOf(req.player.id),
	});
}
export async function create(req, res) {
	const { form, player } = req;
	const name = form.text('name', MAX_NAME), games = selectedGames(form);
	const errors = [];
	if (lengthOf(name) < MIN_NAME) errors.push('Le nom de la table doit faire au moins 3 caractères.');
	if (games.length === 0) errors.push('Vous devez choisir au moins un jeu pour le classement interne.');
	if (!await hasPlaceFor(player.id)) errors.push(`Un joueur peut faire partie de ${MAX_TABLES} tables au maximum.`);
	if (errors.length) return res.errors(...errors);
	const description = keepInks(form.text('description', MAX_DESCRIPTION), await inksOf(player.id));
	const id = await createTable(player.id, { name, description, games, acceptsEverybody: form.has('autoAccept') });
	if (id === null) return res.errors("Vous n'avez pas assez de sucres roux.");
	res.load('head', `group/${id}`);
}

async function countUnread(table, player) {
	const thread = await threadOfTable(table.id, player.id);
	return thread === null ? 0 : countPostsAfter(thread.id, thread.lastReadId);
}
/** Le cadre, qui demande ensuite l'un de ses onglets. */
export async function show(req, res) {
	const table = await tableOf(req), isMember = await memberOf(table, req.player) !== null;
	const tab = req.query.text('go'), from = req.query.text('from');
	res.page('table/show', {
		table,
		member: isMember,
		tab: Object.hasOwn(TABS, tab) && (isMember || !TABS[tab]) ? tab : 'description',
		unread: isMember ? await countUnread(table, req.player) : 0,
		from: /^(group(\/list(\?page=\d+)?)?|user\/\d+)$/.test(from) ? from : 'group',
	});
}
export async function description(req, res) {
	const table = await tableOf(req), member = await memberOf(table, req.player);
	const canEdit = table.allows(member, 'EditDescription');
	if (canEdit && req.query.has('edit')) return res.page('table/description_form', { table, inks: await inksOf(req.player.id) });
	const players = Object.values(await findPlayers((await membersOf(table.id)).map(({ playerId }) => playerId)));
	res.page('table/description', {
		table,
		owner: await findPlayer(table.ownerId),
		player: req.player,
		member: member !== null,
		can_edit: canEdit,
		women: Math.round(100 * players.filter(player => player.isFemale).length / Math.max(1, players.length)),
		avatars: players.map(player => player.avatar?.gfx).filter(Boolean).slice(0, AVATARS_SHOWN),
		games: gamesOf(table),
	});
}
export async function saveDescription(req, res) {
	const table = await tableOf(req, 'EditDescription');
	await saveTable(table.id, {
		description: keepInks(req.form.text('description', MAX_DESCRIPTION), await inksOf(req.player.id)),
		logo: checkLogo(req.form.text('logo'), config.siteUri),
	});
	res.load(`group/${table.id}?go=description`);
}

export async function deleteForm(req, res) { res.page('table/delete', { table: await tableOf(req, 'owner') }); }
export async function remove(req, res) {
	await deleteTable((await tableOf(req, 'owner')).id);
	res.load('head', 'group/my');
}
/** Le joueur quitte la table. */
export async function part(req, res) {
	await removeMember(await tableOf(req), req.player.id);
	res.load('head', 'group/my');
}

export async function ranking(req, res) {
	const table = await tableOf(req, 'member'), tallies = await tableTallies(table.id, table.rankingSince);
	res.page('table/ranking', {
		table,
		games: gamesOf(table),
		tallies,
		players: await findPlayers(tallies.map(({ playerId }) => playerId)),
		is_owner: table.ownerId === req.player.id,
	});
}
export async function history(req, res) {
	const duels = await duelsOfTable((await tableOf(req, 'member')).id, 0, GAMES_SHOWN);
	res.page('table/history', {
		duels, games: Object.fromEntries(GAMES), players: await findPlayers(duels.flatMap(duel => Object.values(duel.players))),
	});
}
export async function gamesForm(req, res) { res.page('table/games_form', { table: await tableOf(req, 'owner'), games: releasedGames }); }
export async function changeGames(req, res) {
	const table = await tableOf(req, 'owner'), games = selectedGames(req.form);
	if (games.length === 0) return res.errors('Vous devez choisir au moins un jeu pour le classement interne.');
	await resetRanking(table.id, games);
	res.load(`group/${table.id}/ranking`);
}

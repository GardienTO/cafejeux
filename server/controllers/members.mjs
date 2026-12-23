// Membres d'une table : droits, entrées, invitations et annonce.
import { now } from '../core/clock.mjs';
import { found } from '../core/http.mjs';
import { areSeparated } from '../game/contacts.mjs';
import { findByName, findByNumber, findPlayers } from '../game/players.mjs';
import { findPurse, spendSugar } from '../game/purses.mjs';
import { setting } from '../game/settings.mjs';
import {
	RIGHTS, acceptMember, findMember, invite as sendInvitation, joinProblem, joinTable, membersOf, removeMember, saveRights, saveTable,
} from '../game/tables.mjs';
import { memberOf, tableOf } from './access.mjs';

const MAX_ADVERT = 255;

const playersOf = members => findPlayers(members.map(member => member.playerId));
/** Joueur nommé par l'adresse, et sa place à la table. */
async function find(req, table) {
	const player = found(await findByNumber(req.query.integer('id')));
	return [player, found(await findMember(table.id, player.id))];
}

export async function list(req, res) {
	const table = await tableOf(req), members = await membersOf(table.id), member = await memberOf(table, req.player);
	res.page('table/members', {
		table,
		members,
		players: await playersOf(members),
		rights: Object.entries(RIGHTS).map(([value, label]) => ({ value, label })),
		is_owner: table.ownerId === req.player.id,
		is_member: member !== null,
		can_eject: table.allows(member, 'EjectMember'),
	});
}
export async function changeRight(req, res) {
	const table = await tableOf(req, 'owner'), right = req.query.text('auth');
	found(RIGHTS[right]);
	const [player, member] = await find(req, table), isGiven = req.query.text('v') === 'true';
	const others = member.rights.filter(other => other !== right);
	await saveRights(table.id, player.id, isGiven ? [...others, right] : others);
	res.page('table/right', { table, player, right: { value: right, label: RIGHTS[right] }, given: isGiven });
}
export async function kick(req, res) {
	const table = await tableOf(req, 'EjectMember'), [player] = await find(req, table);
	await removeMember(table, player.id);
	res.load(`group/${table.id}/members`);
}

export async function joinForm(req, res) {
	const table = await tableOf(req), member = await findMember(table.id, req.player.id);
	const result = member === null ? await joinProblem(table, req.player.id) : member.isPending ? 'pending' : 'joined';
	res.page('table/join', { table, result });
}
export async function join(req, res) {
	const table = await tableOf(req), result = await joinTable(table, req.player.id);
	if (result === 'joined') return res.load('head', `group/${table.id}`);
	res.page('table/join', { table, result });
}

export async function recruit(req, res) {
	const table = await tableOf(req, 'member'), member = await memberOf(table, req.player);
	const canConfirm = table.allows(member, 'ConfirmMember'), candidates = canConfirm ? await membersOf(table.id, true) : [];
	res.page('table/recruit', {
		table,
		candidates,
		players: await playersOf(candidates),
		can_confirm: canConfirm,
		can_advertise: table.allows(member, 'PostAd'),
		player: req.player,
	});
}
export async function changeAutoAccept(req, res) {
	const table = await tableOf(req, 'ConfirmMember');
	await saveTable(table.id, { accepts_everybody: req.query.text('v') === 'true' });
	res.load(`group/${table.id}/recruit`);
}
export async function accept(req, res) {
	const table = await tableOf(req, 'ConfirmMember'), [player, member] = await find(req, table);
	if (member.isPending && !await acceptMember(table, player.id)) return res.errors("Cette table n'a plus de place disponible.");
	res.load(`group/${table.id}/recruit`);
}
export async function refuse(req, res) {
	const table = await tableOf(req, 'ConfirmMember'), [player, member] = await find(req, table);
	if (member.isPending) await removeMember(table, player.id);
	res.load(`group/${table.id}/recruit`);
}
export async function invite(req, res) {
	const table = await tableOf(req, 'member'), player = await findByName(req.form.text('name', 64));
	if (player === null) return res.errors("Cet utilisateur n'existe pas.");
	if (await findMember(table.id, player.id)) return res.errors('Ce joueur fait déjà partie de la table.');
	if (await areSeparated(req.player.id, player.id)) return res.errors('Ce joueur refuse vos invitations.');
	await sendInvitation(table, req.player, player.id);
	res.page('table/invited', { player });
}

export async function advertForm(req, res) { res.page('table/advert_form', { table: await tableOf(req, 'PostAd') }); }
export async function postAdvert(req, res) {
	const table = await tableOf(req, 'PostAd'), advert = req.form.text('content', MAX_ADVERT);
	if (advert === '') return res.errors('Votre annonce est vide.');
	if (!await spendSugar(req.player.id, setting('advert_price'))) return res.errors("Vous n'avez pas assez de sucres roux.");
	await saveTable(table.id, { advert, advert_at: now() });
	res.page('table/advert_posted', { table, purse: await findPurse(req.player.id) });
}

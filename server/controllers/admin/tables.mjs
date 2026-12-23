import { found } from '../../core/http.mjs';
import { lengthOf } from '../../core/text.mjs';
import { findByNumber, findPlayer, findPlayers } from '../../game/players.mjs';
import { log } from '../../game/staff.mjs';
import { deleteTable, findMember, findTable, latestTables, membersOf, saveTable, searchTables, tablePages } from '../../game/tables.mjs';
import { inputOf, showPanel } from './panel.mjs';

const MIN_NAME = 3, MAX_NAME = 40, MAX_DESCRIPTION = 10_000;

const find = async req => found(await findTable(req.params.id));

export async function list(req, res) {
	const input = inputOf(req), text = input.text('q', MAX_NAME);
	const pages = text === '' ? await tablePages() : 1, page = input.page(pages);
	const tables = text === '' ? await latestTables(page) : await searchTables(text);
	await showPanel(req, res, 'tables', { tables, owners: await findPlayers(tables.map(table => table.ownerId)), text, page, pages });
}
export async function show(req, res, notes) {
	const table = await find(req), ids = (await membersOf(table.id)).map(({ playerId }) => playerId);
	const players = await findPlayers(ids), members = ids.map(id => players[id]);
	await showPanel(req, res, 'table', {
		table,
		members,
		names: new Map(members.map(player => [player.number, player.displayName])),
		owner_number: players[table.ownerId]?.number ?? null,
	}, notes);
}
export async function save(req, res) {
	const { form } = req, table = await find(req);
	const name = form.text('name', MAX_NAME), owner = await findByNumber(form.integer('owner'));
	if (lengthOf(name) < MIN_NAME) return show(req, res, { error: 'Le nom est trop court.' });
	if (owner === null || (await findMember(table.id, owner.id))?.isPending !== false) {
		return show(req, res, { error: 'Le créateur doit être un membre de la table.' });
	}
	await saveTable(table.id, {
		name,
		owner_id: owner.id,
		description: form.text('description', MAX_DESCRIPTION),
		logo: form.has('keep_logo') ? table.logo : '',
		...(!form.has('keep_advert') && { advert: '', advert_at: 0 }),
	});
	await log(req.player, `a modifié la table « ${table.name} »`, owner);
	await show(req, res, { done: 'La table est enregistrée.' });
}
export async function remove(req, res) {
	const table = await find(req);
	await deleteTable(table.id);
	await log(req.player, `a supprimé la table « ${table.name} »`, await findPlayer(table.ownerId));
	res.load('admin/tables');
}

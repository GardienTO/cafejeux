// Salle d'une table : tchat, places, meubles, et son forum d'une seule page.
import { HttpError, found } from '../core/http.mjs';
import { keepInks } from '../core/text.mjs';
import { deletePost, findPost, findThread, markThreadRead, postAtTable, postPages, postsOf, threadOfTable } from '../game/forums.mjs';
import { saveRoom, stockOf } from '../game/furniture.mjs';
import { findPlayers } from '../game/players.mjs';
import { InvalidRoomError } from '../game/room-codec.mjs';
import { inksOf } from '../game/shop.mjs';
import { clearSeats, saveSeat, saveWatchesChat } from '../game/tables.mjs';
import { memberOf, tableOf } from './access.mjs';

const MAX_ROOM = 20_000, MAX_LENGTH = 5000;

export async function chat(req, res) {
	const table = await tableOf(req, 'member');
	res.page('table/chat', {
		table, player: req.player, member: await memberOf(table, req.player), is_owner: table.ownerId === req.player.id,
	});
}
export async function sit(req, res) {
	const table = await tableOf(req, 'member'), seat = req.form.text('seat', 10);
	if (!/^\d{1,3},\d{1,3}$/.test(seat)) throw new HttpError(400);
	await saveSeat(table.id, req.player.id, seat);
	res.status(204).end();
}
export async function watch(req, res) {
	await saveWatchesChat((await tableOf(req, 'member')).id, req.player.id, req.query.text('v') === 'true');
	res.html('');
}

export async function editor(req, res) {
	const table = await tableOf(req, 'owner');
	res.page('table/room_editor', { table, stock: await stockOf(table.id) });
}
/** Appelée par l'animation de la salle, qui attend exactement cette réponse. */
export async function save(req, res) {
	const table = await tableOf(req, 'owner');
	try {
		await saveRoom(table.id, req.form.text('raw', MAX_ROOM));
	} catch (error) {
		throw error instanceof InvalidRoomError ? new HttpError(400) : error;
	}
	await clearSeats(table.id);
	res.type('text/plain').send('ok');
}

/** Les derniers messages d'abord. */
export async function forum(req, res) {
	const { player } = req, table = await tableOf(req, 'member'), thread = await threadOfTable(table.id, player.id);
	const pages = thread ? await postPages(thread.id) : 1, page = req.query.page(pages);
	const posts = thread ? await postsOf(thread.id, page, true) : [];
	if (thread) await markThreadRead(thread.id, player.id, thread.lastPostId);
	res.page('table/forum', {
		table,
		player,
		posts,
		last_read: thread?.lastReadId ?? 0,
		players: await findPlayers(posts.map(post => post.authorId)),
		can_delete: table.allows(await memberOf(table, player), 'DeletePost'),
		inks: await inksOf(player.id),
		page,
		pages,
	});
}
export async function post(req, res) {
	const table = await tableOf(req, 'member');
	const content = keepInks(req.form.text('message', MAX_LENGTH), await inksOf(req.player.id));
	if (content !== '') await postAtTable(table.id, req.player.id, content);
	res.load(`group/${table.id}/forum`);
}
/** Un joueur peut aussi supprimer ses propres messages. */
export async function removePost(req, res) {
	const table = await tableOf(req, 'member'), message = found(await findPost(req.query.integer('id')));
	found((await findThread(message.threadId, req.player.id))?.tableId === table.id);
	found(message.authorId === req.player.id || table.allows(await memberOf(table, req.player), 'DeletePost'));
	await deletePost(message);
	res.load(`group/${table.id}/forum`);
}

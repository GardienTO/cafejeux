import { found } from '../core/http.mjs';
import { MAX_CHAT_LENGTH, say } from '../game/chat.mjs';
import { findDuel } from '../game/duels.mjs';
import { inksOf } from '../game/shop.mjs';
import { tableOf } from './access.mjs';

async function answer(req, res, room) {
	const ink = req.form.integer('ink'), inks = await inksOf(req.player.id);
	const isSaid = await say(room, req.player.id, req.form.text('text', MAX_CHAT_LENGTH), inks.includes(ink) ? ink : 0);
	res.status(isSaid ? 204 : 400).end();
}
export async function sayAtTable(req, res) { await answer(req, res, (await tableOf(req, 'member')).chatRoom); }
export async function sayInGame(req, res) {
	const duel = found(await findDuel(req.params.duel));
	found(duel.seatOf(req.player.id));
	await answer(req, res, duel.chatRoom);
}
export async function smileys(req, res) {
	const name = key => req.query.text(key, 60).replace(/[^\w-]/g, '');
	res.page('chat/smileys', { inks: await inksOf(req.player.id), reference: name('id'), input: name('input'), room: name('room') });
}

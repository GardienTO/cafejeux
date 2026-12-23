// Tchat des tables et des parties, et joueurs présents dans chaque salle.
import * as db from '../core/db.mjs';
import { DAY, now, today } from '../core/clock.mjs';
import { cutAt } from '../core/text.mjs';
import { findPlayers, markSeen, onlineSince } from './players.mjs';
import { standUp } from './tables.mjs';

export const MAX_CHAT_LENGTH = 200;
const KEPT_FOR = 7 * DAY, MAX_MESSAGES = 200;
/** Commandes, comme « /lol ». Les valeurs sont celles des macros « cmd_… » de public/ctpl/chat.mtt, sauf « speech ». */
const COMMANDS = {
	me: 'speech', em: 'speech', lol: 'Lol', mdr: 'Lol', yes: 'Yes', oui: 'Yes', vi: 'Yes', no: 'No', non: 'No', love: 'Love', aime: 'Love',
	cry: 'Cry', pleure: 'Cry', out: 'Out', sort: 'Out', sors: 'Out', cool: 'Happy', content: 'Happy', puke: 'Puke', vomi: 'Puke',
	jump: 'Jump', saute: 'Jump', hop: 'Jump', play: 'Fight', duel: 'Fight', defi: 'Fight', jouer: 'Fight', angry: 'Angry', enerve: 'Angry',
	token: 'Token', sucre: 'Token',
};

/** `room` : « group_ » et le numéro d'une table, ou « party_ » et l'id d'un duel. Faux quand il n'y a rien à dire. */
export async function say(room, playerId, text, ink) {
	const command = /^\/([\p{L}\p{N}_]+)\s*(.*)$/su.exec(text);
	const kind = command ? Object.hasOwn(COMMANDS, command[1].toLowerCase()) && COMMANDS[command[1].toLowerCase()] : 'msg';
	const hasContent = kind === 'msg' || kind === 'speech';
	const content = command ? command[2] : text;
	if (!kind || hasContent && content === '') return false;
	// La transaction rend les messages visibles dans l'ordre de leurs ids : un lecteur demande ceux d'après le dernier.
	await db.transaction(async () => {
		await db.run(
			`INSERT INTO chat_message (id, room, player_id, kind, content, ink, sent_at)
			 VALUES (:id, :room, :playerId, :kind, :content, :ink, :now)`,
			{ id: await db.next('chat'), room, playerId, kind, content: hasContent ? cutAt(content, MAX_CHAT_LENGTH) : '', ink, now: now() },
		);
		await db.run('DELETE FROM chat_message WHERE room = :room AND sent_at < :limit', { room, limit: now() - KEPT_FOR });
	});
	return true;
}
export const lastChatId = () => db.count(`SELECT value FROM sequence WHERE name = 'chat'`);
/** Messages après `id`, dans l'ordre ; les derniers quand il y en a trop. */
export const chatAfter = async (rooms, id, since = 0) => (await db.shapes(
	`SELECT * FROM chat_message WHERE id > :id AND sent_at >= :since AND room = ANY(:rooms) ORDER BY id DESC LIMIT :limit`,
	{ rooms, id, since, limit: MAX_MESSAGES },
)).reverse();
export const latestChat = limit => db.shapes(`SELECT * FROM chat_message WHERE content <> '' ORDER BY id DESC LIMIT :limit`, { limit });
export const findChatMessage = id => db.shaped('SELECT * FROM chat_message WHERE id = :id', { id });
export const deleteChatMessage = id => db.run('DELETE FROM chat_message WHERE id = :id', { id });

export async function comeIn(player) {
	if (!player.isOnline) await standUp(player.id);
	await markSeen(player.id, now());
}
/**
 * Comme sur le site d'origine, les membres connectés d'une table sont tous dans sa salle, quelle que soit la page qu'ils regardent.
 * Rend { id de la table : [{ player, drinkId, seat }] } ; `seat` est null à la porte.
 */
export async function guestsOf(tableIds) {
	const guests = Object.fromEntries(tableIds.map(id => [id, []]));
	const lines = await db.shapes(
		`SELECT member.table_id, member.player_id, member.seat, drink.drink_id FROM table_member AS member
		 JOIN player ON player.id = member.player_id
		 LEFT JOIN daily_drink AS drink ON drink.player_id = member.player_id AND drink.day = :day
		 WHERE NOT member.is_pending AND player.seen_at >= :since AND member.table_id = ANY(:tableIds) ORDER BY player.number`,
		{ tableIds, day: today(), since: onlineSince() },
	);
	const players = await findPlayers(lines.map(line => line.playerId));
	for (const { tableId, playerId, drinkId, seat } of lines) guests[tableId].push({ player: players[playerId], drinkId, seat });
	return guests;
}

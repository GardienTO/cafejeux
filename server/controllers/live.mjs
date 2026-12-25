// Tout ce qui se passe autour d'un joueur, demandé par js/live/ toutes les quelques secondes. Remplace la connexion du site d'origine à
// son serveur de jeu.
import { HOUR, now } from '../core/clock.mjs';
import { format, formatChat } from '../core/text.mjs';
import { version } from '../core/version.mjs';
import { receivedChallenges, sentChallenge, takeRefusal } from '../game/challenges.mjs';
import { chatAfter, comeIn, guestsOf, lastChatId } from '../game/chat.mjs';
import { opponentOf } from '../game/duel.mjs';
import { findDuel } from '../game/duels.mjs';
import { GAMES } from '../game/games.mjs';
import { invitationOf, queuedPlayers, stayInQueue, stayOnStandby, waitingDuel, waitingPlayers } from '../game/matchmaker.mjs';
import { countUnread, lastUnreadAuthor } from '../game/messages.mjs';
import { findPlayer, findPlayers } from '../game/players.mjs';
import { findPurse } from '../game/purses.mjs';
import { notice } from '../game/settings.mjs';
import { applicantsOf, findTable, membershipsOf, tablesOf } from '../game/tables.mjs';

/** Une page qui vient de s'ouvrir montre la fin de la conversation. */
const OLD_MESSAGES = 30, OLD_MESSAGES_FOR = HOUR;

const nameOf = async id => id === null ? null : (await findPlayer(id))?.displayName ?? null;

async function describeTables(tables, members) {
	const guests = await guestsOf(tables.map(table => table.id));
	return tables.map(table => ({
		id: table.id,
		name: table.name,
		watched: members[table.id]?.watchesChat === true,
		users: guests[table.id].map(({ player, drinkId, seat }) => ({
			number: player.number, name: player.displayName, gfx: player.avatar?.gfx ?? null, drink: drinkId, seat,
		})),
	}));
}
async function describeChat(rooms, after) {
	const lastId = await lastChatId();
	const messages = after === null ? (await chatAfter(rooms, 0, now() - OLD_MESSAGES_FOR)).slice(-OLD_MESSAGES) : await chatAfter(rooms, after);
	const players = await findPlayers(messages.map(message => message.playerId));
	return {
		// Un message a pu arriver depuis le début de cette fonction.
		last: Math.max(lastId, messages.at(-1)?.id ?? 0),
		old: after === null,
		messages: messages.map(({ id, room, playerId, kind, content, ink, sentAt }) => ({
			id, room, number: players[playerId].number, name: players[playerId].displayName, kind, html: formatChat(content), ink, at: sentAt,
		})),
	};
}
async function describeApplications(tables, members) {
	const names = Object.fromEntries(
		tables.filter(table => table.allows(members[table.id], 'ConfirmMember')).map(table => [table.id, table.name]),
	);
	const applicants = await applicantsOf(Object.keys(names).map(Number));
	const players = await findPlayers(applicants.map(applicant => applicant.playerId));
	return applicants.map(({ tableId, playerId }) => ({
		table: tableId, tableName: names[tableId], number: players[playerId].number, name: players[playerId].displayName,
	}));
}
const describeChallenges = async playerId => Promise.all((await receivedChallenges(playerId)).map(async challenge => ({
	id: challenge.id,
	name: await nameOf(challenge.playerId),
	game: GAMES.get(challenge.gameId).name,
	icon: GAMES.get(challenge.gameId).slug,
	table: challenge.tableId === null ? null : (await findTable(challenge.tableId))?.name ?? null,
})));
async function describeRefusal(playerId) {
	const refusal = await takeRefusal(playerId);
	return refusal && { name: await nameOf(refusal.opponentId), reason: refusal.answer };
}
async function placeInQueue(playerId) {
	await stayInQueue(playerId);
	const players = await queuedPlayers(), index = players.indexOf(playerId);
	return index < 0 ? null : { position: index + 1, count: players.length };
}
async function describeDuel(playerId) {
	const duel = await waitingDuel(playerId);
	return duel && {
		id: duel.id,
		game: duel.gameId,
		accepted: duel.kind === 'bar' ? null : await nameOf(duel.players[opponentOf(duel.seatOf(playerId))]),
	};
}

/** `after` est l'id du dernier message de tchat reçu, `party` la partie à l'écran, et `standby` si le
 *  joueur attend quelqu'un en jouant contre un robot. Tout est facultatif. */
export async function show(req, res) {
	const { player, query } = req;
	await comeIn(player);
	const isOnStandby = query.has('standby');
	if (isOnStandby) await stayOnStandby(player.id);
	const tables = await tablesOf(player.id), members = await membershipsOf(player.id);
	const { freeSugar, boughtSugar, caps } = await findPurse(player.id);
	const unread = await countUnread(player.id);
	const rooms = tables.map(table => table.chatRoom);
	const party = await findDuel(query.text('party', 32));
	if (party?.seatOf(player.id)) rooms.push(party.chatRoom);
	const text = notice(now());
	res.data({
		version,
		purse: { free: freeSugar, bought: boughtSugar, caps },
		unread,
		from: unread === 0 ? null : await nameOf(await lastUnreadAuthor(player.id)),
		tables: await describeTables(tables, members),
		chat: await describeChat(rooms, query.has('after') ? query.integer('after') : null),
		applications: await describeApplications(tables, members),
		challenges: await describeChallenges(player.id),
		sent: (await sentChallenge(player.id))?.id ?? null,
		refusal: await describeRefusal(player.id),
		queue: await placeInQueue(player.id),
		waiting: await waitingPlayers(player.id),
		// Le joueur ne sait pas qui c'est avant d'accepter.
		invitation: isOnStandby ? await invitationOf(player.id) : null,
		notice: text && format(text),
		duel: await describeDuel(player.id),
	});
}

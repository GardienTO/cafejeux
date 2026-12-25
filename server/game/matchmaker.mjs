// Réunit les joueurs : recherche au bar, file d'attente de ceux qui n'ont plus de sucre, et défis acceptés.
import { randomInt } from 'node:crypto';
import * as db from '../core/db.mjs';
import { SECOND, now } from '../core/clock.mjs';
import { createDuel, findUnfinished, joinDuel } from './duels.mjs';
import { optionsOfPlayers } from './games.mjs';
import { lockPlayers } from './players.mjs';
import { findPurse, payGame } from './purses.mjs';
import { updateDuel } from './referee.mjs';
import { setting } from './settings.mjs';

/** Qui attend un adversaire demande des nouvelles chaque seconde ; dans la file, toutes les quelques secondes. */
const MAX_SEARCH_SILENCE = 15_000, MAX_QUEUE_SILENCE = 30_000;
/** Ensuite, un joueur seul joue avec quelqu'un de la file, toujours avant qu'un robot vienne. */
const maxWait = () => Math.min(4, Math.max(0, setting('robot_delay') - 1)) * SECOND;

export const joinQueue = playerId => db.run(
	`INSERT INTO duel_queue (player_id, joined_at, seen_at) VALUES (:playerId, :now, :now)
	 ON CONFLICT (player_id) DO UPDATE SET seen_at = excluded.seen_at`, { playerId, now: now() },
);
export const stayInQueue = playerId => db.run('UPDATE duel_queue SET seen_at = :now WHERE player_id = :playerId', { playerId, now: now() });
export const leaveQueue = playerId => db.run('DELETE FROM duel_queue WHERE player_id = :playerId', { playerId });
/** Ids, par ordre d'arrivée. */
export const queuedPlayers = () => db.column(
	'SELECT player_id FROM duel_queue WHERE seen_at >= :limit ORDER BY joined_at, player_id', { limit: now() - MAX_QUEUE_SILENCE },
);

export async function cancelSearch(playerId) {
	await db.run('DELETE FROM duel_search WHERE player_id = :playerId', { playerId });
	await db.run('DELETE FROM duel_standby WHERE player_id = :playerId', { playerId });
}
/** Nombre d'autres joueurs qui attendent, par id de jeu. Un joueur ne voit plus ceux qui lui ont dit non. */
export async function waitingPlayers(playerId) {
	const games = await db.shapes(
		`SELECT game_id, COUNT(*) AS players FROM (
		   SELECT game_id FROM duel_search WHERE player_id <> :playerId AND seen_at >= :limit
		   UNION ALL
		   SELECT game_id FROM duel_standby WHERE player_id <> :playerId AND seen_at >= :limit AND declined_id IS DISTINCT FROM :playerId
		 ) AS waiting GROUP BY game_id`,
		{ playerId, limit: now() - MAX_SEARCH_SILENCE },
	);
	return Object.fromEntries(games.map(({ gameId, players }) => [gameId, players]));
}

/** Un robot vient : le joueur ne cherche plus, mais on peut encore lui proposer une partie. */
export const standBy = (gameId, playerId) => db.transaction(async () => {
	await cancelSearch(playerId);
	await db.run(
		`INSERT INTO duel_standby (player_id, game_id, seen_at) VALUES (:playerId, :gameId, :now)
		 ON CONFLICT (player_id) DO NOTHING`, { playerId, gameId, now: now() },
	);
});
export const stayOnStandby = playerId => db.run('UPDATE duel_standby SET seen_at = :now WHERE player_id = :playerId', { playerId, now: now() });
/** Vrai si des joueurs contre un robot peuvent encore répondre à celui qui cherche. */
export const hasStandby = async (gameId, playerId) => await db.count(
	`SELECT COUNT(*) FROM duel_standby
	 WHERE game_id = :gameId AND player_id <> :playerId AND seen_at >= :limit AND declined_id IS DISTINCT FROM :playerId`,
	{ gameId, playerId, limit: now() - MAX_SEARCH_SILENCE },
) > 0;
/** Début de la recherche à laquelle ce joueur peut répondre, ou null. Tous ceux du même jeu la voient. */
export const invitationOf = playerId => db.value(
	`SELECT duel_search.started_at FROM duel_standby JOIN duel_search ON duel_search.game_id = duel_standby.game_id
	 WHERE duel_standby.player_id = :playerId AND duel_search.player_id <> :playerId AND duel_search.seen_at >= :limit
	   AND declined_id IS DISTINCT FROM duel_search.player_id`,
	{ playerId, limit: now() - MAX_SEARCH_SILENCE },
);
export const declineInvitation = playerId => db.run(
	`UPDATE duel_standby SET declined_id = duel_search.player_id FROM duel_search
	 WHERE duel_standby.player_id = :playerId AND duel_search.game_id = duel_standby.game_id`, { playerId },
);
/** Prend le joueur en attente, pour que personne d'autre ne le puisse. */
const takeWaiting = (gameId, playerId) => db.value(
	'DELETE FROM duel_search WHERE game_id = :gameId AND player_id <> :playerId AND seen_at >= :limit RETURNING player_id',
	{ gameId, playerId, limit: now() - MAX_SEARCH_SILENCE },
);
/** Durée de l'attente. Sans effet si quelqu'un d'autre s'est mis à attendre entre-temps. */
async function wait(gameId, playerId) {
	const startedAt = await db.value(
		`INSERT INTO duel_search (game_id, player_id, seen_at, started_at) VALUES (:gameId, :playerId, :now, :now)
		 ON CONFLICT (game_id) DO UPDATE SET
		   started_at = CASE WHEN duel_search.player_id = excluded.player_id AND duel_search.seen_at >= :limit
		     THEN duel_search.started_at ELSE excluded.started_at END,
		   player_id = excluded.player_id, seen_at = excluded.seen_at
		 WHERE duel_search.player_id = excluded.player_id OR duel_search.seen_at < :limit RETURNING started_at`,
		{ gameId, playerId, now: now(), limit: now() - MAX_SEARCH_SILENCE },
	);
	return now() - (startedAt ?? now());
}

async function unfinished(playerId) {
	const duel = await findUnfinished(playerId);
	return duel === null || (await updateDuel(duel)).outcome !== null ? null : duel;
}
export const isBusy = async playerId => await unfinished(playerId) !== null;
/** Duel que le joueur n'a pas encore ouvert : il doit aller sur la page de son jeu. */
export async function waitingDuel(playerId) {
	const duel = await unfinished(playerId);
	return duel !== null && duel.seenAt[duel.seatOf(playerId)] === null ? duel : null;
}

/** `payers` : ids de ceux qui paient un sucre. */
async function create({ gameId, kind, tableId = null, ids, payers }) {
	const order = randomInt(2) === 0 ? ids : ids.toReversed();
	const players = { 1: order[0], 2: order[1] }, paid = { 1: null, 2: null };
	for (const seat of [1, 2]) {
		await cancelSearch(players[seat]);
		await leaveQueue(players[seat]);
		if (payers.includes(players[seat])) paid[seat] = await payGame(players[seat]);
	}
	return createDuel({ gameId, kind, tableId, players, paid, options: await optionsOfPlayers(gameId, ids) });
}
/** Entre deux joueurs d'accord, qui paient chacun un sucre. Null quand l'un d'eux ne peut pas jouer. */
export const startDuel = ({ gameId, kind, tableId = null, ids }) => db.transaction(async () => {
	await lockPlayers(ids);
	for (const id of ids) if (await isBusy(id) || !(await findPurse(id)).hasSugar) return null;
	return create({ gameId, kind, tableId, ids, payers: ids });
});
/** Le premier qui accepte joue. Rend null pour les suivants, ou si celui qui cherchait est parti. */
export const acceptInvitation = playerId => db.transaction(async () => {
	const gameId = await db.value('SELECT game_id FROM duel_standby WHERE player_id = :playerId', { playerId });
	const opponentId = gameId === null ? null : await takeWaiting(gameId, playerId);
	return opponentId === null ? null : startDuel({ gameId, kind: 'bar', ids: [playerId, opponentId] });
});
async function startWithQueue(gameId, playerId) {
	for (const opponentId of await queuedPlayers()) {
		if (opponentId === playerId) continue;
		await lockPlayers([playerId, opponentId]);
		if (!await isBusy(opponentId)) return create({ gameId, kind: 'bar', ids: [playerId, opponentId], payers: [playerId] });
	}
	return null;
}

/** Rend un duel, null tant que personne n'est venu, « busy » si le joueur a un duel ouvert ailleurs, ou « no-sugar ». */
export async function search(playerId, gameId) {
	const current = await unfinished(playerId);
	const join = duel => joinDuel(duel.id, duel.seatOf(playerId));
	// L'adversaire vient d'arriver, ou le joueur a déjà ouvert ce duel ailleurs.
	if (current !== null) return current.gameId === gameId && await join(current) ? current : 'busy';
	if (!(await findPurse(playerId)).hasSugar) {
		await cancelSearch(playerId);
		return 'no-sugar';
	}
	return db.transaction(async () => {
		const opponentId = await takeWaiting(gameId, playerId);
		let duel = opponentId === null ? null : await startDuel({ gameId, kind: 'bar', ids: [playerId, opponentId] });
		if (duel === null && await wait(gameId, playerId) >= maxWait()) duel = await startWithQueue(gameId, playerId);
		if (duel !== null) await join(duel);
		return duel;
	});
}

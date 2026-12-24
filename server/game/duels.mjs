// Duels dans la base. Chaque changement est une seule requête conditionnelle : celles des deux joueurs peuvent arriver ensemble.
import { randomBytes } from 'node:crypto';
import * as db from '../core/db.mjs';
import { DAY, now } from '../core/clock.mjs';
import { Duel, TIME_PER_PLAYER, opponentOf } from './duel.mjs';

/** Les messages sont l'enregistrement de la partie, à revoir jusqu'à leur suppression. */
export const MESSAGES_KEPT_FOR = 30 * DAY;
/** Les duels annulés ne sont jamais montrés. */
const PLAYED = `ended_at IS NOT NULL AND end_reason NOT IN ('cancelled', 'disputed')`;
const POINTS_PER_VICTORY = 3;

export const selectDuels = async (condition, values) => (await db.rows(`SELECT * FROM duel WHERE ${condition}`, values)).map(line => new Duel(line));
export const findDuel = async id => (await selectDuels('id = :id', { id }))[0] ?? null;
export const findUnfinished = async playerId => (await selectDuels(
	'ended_at IS NULL AND (player1_id = :playerId AND claim1 IS NULL OR player2_id = :playerId AND claim2 IS NULL)', { playerId },
))[0] ?? null;

/** `players` et `paid` : par place. */
export async function createDuel({ gameId, kind, tableId, players, paid, options }) {
	const id = randomBytes(16).toString('hex');
	await db.run(
		`INSERT INTO duel (id, game_id, kind, table_id, player1_id, player2_id, paid1, paid2, options, created_at, time1, time2)
		 VALUES (:id, :gameId, :kind, :tableId, :player1, :player2, :paid1, :paid2, :options, :now, :time, :time)`,
		{
			id, gameId, kind, tableId, player1: players[1], player2: players[2], paid1: paid[1], paid2: paid[2],
			options: options.map(Number).join(','), now: now(), time: TIME_PER_PLAYER,
		},
	);
	await forgetOldMessages(now() - MESSAGES_KEPT_FOR);
	return findDuel(id);
}
/** Les anciens duels restent dans la base : seuls ceux qui ont encore leurs messages sont relus. */
async function forgetOldMessages(limit) {
	const ids = await db.column('UPDATE duel SET is_recorded = false WHERE is_recorded AND created_at < :limit RETURNING id', { limit });
	if (ids.length) await db.run('DELETE FROM duel_message WHERE duel_id = ANY(:ids)', { ids });
}

/** Faux si le joueur avait déjà ouvert ce duel. */
export const joinDuel = async (id, seat) => await db.run(
	`UPDATE duel SET seen${seat}_at = :now WHERE id = :id AND seen${seat}_at IS NULL AND ended_at IS NULL`, { id, now: now() },
) > 0;
export const markDuelSeen = (id, seat) => db.run(`UPDATE duel SET seen${seat}_at = :now WHERE id = :id`, { id, now: now() });
/** Sans effet si le début est déjà connu. */
export const saveStart = (id, start) => db.run(
	'UPDATE duel SET start_data = :start WHERE id = :id AND start_data IS NULL AND turn_started_at IS NULL', { id, start },
);
export const saveRuling = (id, { verdict, result }) => db.run(
	'UPDATE duel SET is_checked = :isChecked, result = COALESCE(result, :result) WHERE id = :id',
	{ id, isChecked: verdict === 'allowed', result },
);
export const startClock = id => db.run(
	'UPDATE duel SET turn_started_at = :now WHERE id = :id AND turn_started_at IS NULL', { id, now: now() },
);
/** Sans effet si ce n'est pas le tour de ce joueur. */
export const passTurn = (id, seat) => db.run(
	`UPDATE duel SET turn = :next, time${seat} = time${seat} - (:now - turn_started_at), turn_started_at = :now
	 WHERE id = :id AND turn = :seat AND turn_started_at IS NOT NULL`, { id, seat, next: opponentOf(seat), now: now() },
);
export const saveClaim = (id, seat, won) => db.run(
	`UPDATE duel SET claim${seat} = :won WHERE id = :id AND claim${seat} IS NULL AND ended_at IS NULL`, { id, won },
);
/** La première fin l'emporte. Vrai si cet appel a terminé le duel. */
export const saveOutcome = async (id, { reason, winner }, isShort) => await db.run(
	`UPDATE duel SET ended_at = :now, end_reason = :reason, winner = :winner, is_short = :isShort
	 WHERE id = :id AND ended_at IS NULL`,
	{ id, reason, winner, isShort, now: now() },
) > 0;

/** Messages d'un joueur : leur nombre, et leur longueur. */
export const measureMessages = (id, seat) => db.row(
	`SELECT COUNT(*) AS count, COALESCE(SUM(LENGTH(payload)), 0) AS length FROM duel_message WHERE duel_id = :id AND seat = :seat`, { id, seat },
);
/** Faux si ce message était déjà reçu. */
export const addMessage = async (id, seat, position, payload) => await db.run(
	`INSERT INTO duel_message (duel_id, seat, position, payload, sent_at) VALUES (:id, :seat, :position, :payload, :now)
	 ON CONFLICT DO NOTHING`, { id, seat, position, payload, now: now() },
) > 0;
export const messagesOf = (id, seat, from) => db.column(
	'SELECT payload FROM duel_message WHERE duel_id = :id AND seat = :seat AND position >= :from ORDER BY position', { id, seat, from },
);
/** [place, message], dans le même ordre que recordingOf(). */
export const historyOf = async id => (await db.rows(
	'SELECT seat, payload FROM duel_message WHERE duel_id = :id ORDER BY sent_at, seat, position', { id },
)).map(line => [line.seat, line.payload]);
/** { seat, sentAt, payload } dans l'ordre d'arrivée, pour un spectateur. */
export const recordingOf = (id, from, until) => db.shapes(
	`SELECT seat, sent_at, payload FROM duel_message WHERE duel_id = :id AND sent_at <= :until
	 ORDER BY sent_at, seat, position LIMIT 1000 OFFSET :from`, { id, from, until },
);

export const countPlayed = playerId => db.count(
	`SELECT COUNT(*) FROM duel WHERE ${PLAYED} AND (player1_id = :playerId OR player2_id = :playerId)`, { playerId },
);
const RECENT = 'ORDER BY COALESCE(ended_at, created_at) DESC, id LIMIT :limit';
/** `kind` : null pour toutes ses parties. */
export const duelsOfPlayer = (playerId, kind, limit) => selectDuels(
	`${PLAYED} AND (player1_id = :playerId OR player2_id = :playerId) AND (:kind::text IS NULL OR kind = :kind) ${RECENT}`,
	{ playerId, kind, limit },
);
export const duelsOfTable = (tableId, since, limit) => selectDuels(
	`${PLAYED} AND table_id = :tableId AND ended_at >= :since ${RECENT}`, { tableId, since, limit },
);
export const runningDuels = (kind, limit) => selectDuels(
	`ended_at IS NULL AND turn_started_at IS NOT NULL AND kind = :kind ${RECENT}`, { kind, limit },
);

/** `rate` : victoires, en pour cent. Une victoire trop rapide compte, sans donner de points. */
function tally({ victories, short_victories: short, draws, total }) {
	const defeats = total - victories - draws;
	return { victories, draws, defeats, points: (victories - short) * POINTS_PER_VICTORY + draws, rate: Math.round(100 * victories / Math.max(1, total)) };
}
/** Parties amicales d'un joueur : { id du jeu : bilan } */
export const friendlyTallies = async playerId => Object.fromEntries((await db.rows(
	`SELECT game_id, COUNT(*) AS total, COUNT(*) FILTER (WHERE winner IS NULL) AS draws,
	   COUNT(*) FILTER (WHERE winner = seat) AS victories, COUNT(*) FILTER (WHERE winner = seat AND is_short) AS short_victories
	 FROM (SELECT *, CASE WHEN player1_id = :playerId THEN 1 ELSE 2 END AS seat FROM duel) AS duel
	 WHERE ${PLAYED} AND kind = 'friendly' AND (player1_id = :playerId OR player2_id = :playerId) GROUP BY game_id`, { playerId },
)).map(line => [line.game_id, tally(line)]));
/** Classement d'une table : [{ playerId, …bilan }], le meilleur d'abord, et le dernier qui a joué entre deux joueurs à égalité. */
export const tableTallies = async (tableId, since) => (await db.rows(
	`SELECT player_id, COUNT(*) AS total, COUNT(*) FILTER (WHERE winner IS NULL) AS draws, COUNT(*) FILTER (WHERE winner = seat) AS victories,
	   COUNT(*) FILTER (WHERE winner = seat AND is_short) AS short_victories
	 FROM (
	   SELECT player1_id AS player_id, 1 AS seat, winner, is_short, ended_at FROM duel WHERE ${PLAYED} AND table_id = :tableId AND ended_at >= :since
	   UNION ALL
	   SELECT player2_id AS player_id, 2 AS seat, winner, is_short, ended_at FROM duel WHERE ${PLAYED} AND table_id = :tableId AND ended_at >= :since
	 ) AS result GROUP BY player_id ORDER BY MAX(ended_at) DESC, player_id`, { tableId, since },
)).map(line => ({ playerId: line.player_id, ...tally(line) })).sort((a, b) => b.points - a.points);

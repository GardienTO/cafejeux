// Défis entre deux joueurs connectés.
import * as db from '../core/db.mjs';
import { now } from '../core/clock.mjs';
import { areSeparated } from './contacts.mjs';
import { isBusy, startDuel } from './matchmaker.mjs';
import { findPurse } from './purses.mjs';
import { membershipsOf, tablesOf } from './tables.mjs';

const LIFETIME = 120_000;

const select = (condition, values) => db.shapes(
	`SELECT * FROM challenge WHERE ${condition} AND answer IS NULL AND sent_at > :limit ORDER BY id`, { ...values, limit: now() - LIFETIME },
);
export const sentChallenge = async playerId => (await select('player_id = :playerId', { playerId }))[0] ?? null;
export const receivedChallenge = async (id, playerId) => (await select('id = :id AND opponent_id = :playerId', { id, playerId }))[0] ?? null;
/** Sans ceux des joueurs bloqués. */
export const receivedChallenges = playerId => select(
	`opponent_id = :playerId AND NOT EXISTS (
	   SELECT 1 FROM contact WHERE kind = 'blocked' AND (contact.player_id = challenge.player_id AND other_id = :playerId
	     OR contact.player_id = :playerId AND other_id = challenge.player_id)
	 )`, { playerId },
);
export const cancelChallenge = playerId => db.run('DELETE FROM challenge WHERE player_id = :playerId', { playerId });
/** Remplace le défi précédent du même joueur. */
export const sendChallenge = (playerId, opponentId, gameId, tableId) => db.transaction(async () => {
	await cancelChallenge(playerId);
	await db.run(
		`INSERT INTO challenge (id, player_id, opponent_id, game_id, table_id, sent_at)
		 VALUES (:id, :playerId, :opponentId, :gameId, :tableId, :now)`,
		{ id: await db.next('challenge'), playerId, opponentId, gameId, tableId, now: now() },
	);
});
export const refuseChallenge = (challenge, answer) => db.run('UPDATE challenge SET answer = :answer WHERE id = :id', { id: challenge.id, answer });
/** Rend le dernier refus pas encore lu, { opponentId, answer }, et l'oublie. */
export const takeRefusal = playerId => db.value('SELECT 1 FROM challenge WHERE player_id = :playerId AND answer IS NOT NULL', { playerId })
	.then(found => found && db.shaped(
		'DELETE FROM challenge WHERE player_id = :playerId AND answer IS NOT NULL RETURNING opponent_id, answer', { playerId },
	));

export const isAvailable = async player => player.isOnline && !await isBusy(player.id);
export async function commonTables(player, opponent) {
	const memberships = await membershipsOf(opponent.id);
	return (await tablesOf(player.id)).filter(table => memberships[table.id]?.isPending === false);
}
/** Raison du refus, null si le défi est permis. */
export async function challengeProblem(player, opponent) {
	if (player.id === opponent.id) return 'Vous ne pouvez pas vous défier vous-même.';
	if (await areSeparated(player.id, opponent.id)) return 'Ce joueur ne peut pas recevoir vos défis.';
	if (!await isAvailable(opponent)) {
		return "Ce joueur n'est pas disponible pour un match amical (seuls les joueurs connectés et non occupés peuvent être défiés).";
	}
	if (await isBusy(player.id)) return 'Vous avez déjà une partie en cours.';
	return (await findPurse(player.id)).hasSugar ? null : "Vous n'avez plus de sucre pour jouer.";
}
/** Null quand l'un des joueurs ne peut plus jouer. */
export const acceptChallenge = ({ gameId, tableId, playerId, opponentId }) => db.transaction(async () => {
	const duel = await startDuel({ gameId, kind: tableId === null ? 'friendly' : 'table', tableId, ids: [playerId, opponentId] });
	await cancelChallenge(playerId);
	await cancelChallenge(opponentId);
	return duel;
});

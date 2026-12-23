// Parties qui ressemblent à de la triche. Le juge a déjà refusé les coups interdits ; quand il n'a pas suivi une partie, le serveur ne
// peut que comparer ce que disent les navigateurs.
import * as db from '../core/db.mjs';
import { selectDuels } from './duels.mjs';

const MAX_SHOWN = 30, MAX_UNFINISHED = 200;
/** En dessous, un joueur peut simplement être meilleur que l'autre. */
const MIN_GAMES = 5, MIN_WON_PERCENTAGE = 80;

export const unfinishedDuels = () => selectDuels('ended_at IS NULL ORDER BY created_at DESC, id LIMIT :limit', { limit: MAX_UNFINISHED });
export const latestDuels = () => selectDuels('ended_at IS NOT NULL ORDER BY ended_at DESC, id LIMIT :limit', { limit: MAX_SHOWN });
/**
 * Joueurs en désaccord sur la fin d'une partie : l'un des deux navigateurs a menti. Le menteur est celui qui revient dans la liste ;
 * avec le juge, lui seul y figure. Rend [{ playerId, total }].
 */
export const contradictions = since => db.shapes(
	`SELECT player_id, COUNT(*) AS total FROM (
	   SELECT player1_id AS player_id FROM duel WHERE ended_at >= :since AND (claim1 AND result <> 1
	     OR result IS NULL AND (end_reason = 'disputed' OR claim1 AND (claim2 OR winner = 2)))
	   UNION ALL
	   SELECT player2_id AS player_id FROM duel WHERE ended_at >= :since AND (claim2 AND result <> 2
	     OR result IS NULL AND (end_reason = 'disputed' OR claim2 AND (claim1 OR winner = 1)))
	 ) AS claim GROUP BY player_id ORDER BY total DESC, player_id LIMIT :limit`, { since, limit: MAX_SHOWN },
);
/**
 * Joueurs qui se retrouvent souvent au bar, où l'adversaire n'est pas choisi, et dont l'un gagne presque toujours : c'est ainsi qu'on
 * monte au classement avec un second compte. Rend [{ winner, loser, won, games }].
 */
export async function unevenPairs(since) {
	const lines = await db.rows(
		`SELECT first_id, second_id, COUNT(*) AS games, COUNT(*) FILTER (WHERE winner_id = first_id) AS first_won,
		   COUNT(*) FILTER (WHERE winner_id = second_id) AS second_won
		 FROM (
		   SELECT LEAST(player1_id, player2_id) AS first_id, GREATEST(player1_id, player2_id) AS second_id,
		     CASE winner WHEN 1 THEN player1_id WHEN 2 THEN player2_id END AS winner_id
		   FROM duel WHERE kind = 'bar' AND end_reason <> 'cancelled' AND ended_at >= :since
		 ) AS game GROUP BY first_id, second_id HAVING COUNT(*) >= :minimum ORDER BY games DESC, first_id, second_id`,
		{ since, minimum: MIN_GAMES },
	);
	return lines.map(line => (line.first_won >= line.second_won
		? { winner: line.first_id, loser: line.second_id, won: line.first_won, games: line.games }
		: { winner: line.second_id, loser: line.first_id, won: line.second_won, games: line.games }
	)).filter(pair => pair.won * 100 >= pair.games * MIN_WON_PERCENTAGE).slice(0, MAX_SHOWN);
}

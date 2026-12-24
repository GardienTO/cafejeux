// Caps gagnés contre les robots, selon leur niveau. Ces parties se jouent dans le seul navigateur du joueur et rien
// ne prouve une victoire : les caps du jour sont donc limités, et rien d'autre n'est donné.
import * as db from '../core/db.mjs';
import { SECOND, now, today } from '../core/clock.mjs';
import { earnCaps } from './purses.mjs';
import { setting } from './settings.mjs';

/** Les robots prennent environ une seconde par coup : personne ne peut les battre plus vite. */
const SHORTEST_GAME = 10;
const shortestGame = () => Math.max(SHORTEST_GAME, setting('shortest_game')) * SECOND;

/** Réglages, dans l'ordre des niveaux de public/js/play/robots/. */
const PRIZES = ['robot_easy_caps', 'robot_medium_caps', 'robot_hard_caps'];

/** Caps par jour au plus, 0 quand les robots ne donnent rien. */
export const robotLimit = () => setting('robot_caps');
/** Caps d'une victoire dans la partie commencée. */
export async function nextPrize(playerId) {
	const game = await db.row('SELECT level, day, caps FROM robot_prize WHERE player_id = :playerId', { playerId });
	if (game === null) return 0;
	const won = game.day === today() ? game.caps : 0;
	return Math.max(0, Math.min(setting(PRIZES[game.level]), robotLimit() - won));
}
/** La partie précédente, si elle n'est pas finie, ne rapporte plus rien. */
export const startRobotGame = (playerId, level) => db.run(
	`INSERT INTO robot_prize (player_id, started_at, day, caps, level) VALUES (:playerId, :now, :day, 0, :level)
	 ON CONFLICT (player_id) DO UPDATE SET started_at = excluded.started_at, level = excluded.level`,
	{ playerId, now: now(), day: today(), level: Math.min(level, PRIZES.length - 1) },
);
/** Vrai si une victoire maintenant serait trop rapide. */
export const isRobotGameShort = async playerId => await db.count(
	'SELECT COUNT(*) FROM robot_prize WHERE player_id = :playerId AND started_at > :latest', { playerId, latest: now() - shortestGame() },
) > 0;
/** Rend les caps gagnés. */
export const winRobotGame = playerId => db.transaction(async () => {
	const caps = await nextPrize(playerId);
	const isOver = await db.run(
		`UPDATE robot_prize SET started_at = NULL, caps = CASE WHEN day = :day THEN caps ELSE 0 END + :caps, day = :day
		 WHERE player_id = :playerId AND started_at <= :latest`, { playerId, caps, day: today(), latest: now() - shortestGame() },
	) > 0;
	if (!isOver || caps === 0) return 0;
	await earnCaps(playerId, caps);
	return caps;
});

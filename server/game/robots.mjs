// Caps gagnés contre les robots, si les administrateurs le permettent. Ces parties se jouent dans le seul navigateur du joueur et rien
// ne prouve une victoire : les caps du jour sont donc limités, et rien d'autre n'est donné.
import * as db from '../core/db.mjs';
import { now, today } from '../core/clock.mjs';
import { earnCaps } from './purses.mjs';
import { setting } from './settings.mjs';

/** Les robots prennent environ une seconde par coup : personne ne peut les battre plus vite. */
const SHORTEST_GAME = 10_000;

/** Caps par jour au plus, 0 quand les robots ne donnent rien. */
export const robotLimit = () => setting('victory_caps') > 0 ? setting('robot_caps') : 0;
/** Caps de la prochaine victoire. */
export async function nextPrize(playerId) {
	const won = await db.count('SELECT caps FROM robot_prize WHERE player_id = :playerId AND day = :day', { playerId, day: today() });
	return Math.max(0, Math.min(setting('victory_caps'), robotLimit() - won));
}
/** La partie précédente, si elle n'est pas finie, ne rapporte plus rien. */
export const startRobotGame = playerId => db.run(
	`INSERT INTO robot_prize (player_id, started_at, day, caps) VALUES (:playerId, :now, :day, 0)
	 ON CONFLICT (player_id) DO UPDATE SET started_at = excluded.started_at`, { playerId, now: now(), day: today() },
);
/** Rend les caps gagnés. */
export const winRobotGame = playerId => db.transaction(async () => {
	const caps = await nextPrize(playerId);
	const isOver = await db.run(
		`UPDATE robot_prize SET started_at = NULL, caps = CASE WHEN day = :day THEN caps ELSE 0 END + :caps, day = :day
		 WHERE player_id = :playerId AND started_at <= :latest`, { playerId, caps, day: today(), latest: now() - SHORTEST_GAME },
	) > 0;
	if (!isOver || caps === 0) return 0;
	await earnCaps(playerId, caps);
	return caps;
});

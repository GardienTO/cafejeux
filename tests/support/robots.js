import assert from 'node:assert/strict';
import { test } from 'node:test';
import { judge } from '../../server/game/judge.mjs';
import { GAMES, playGame, startRobotMatch } from './match.js';

/** Le juge ne peut pas le suivre. */
const NOT_JUDGED = 'miniwar';
const LEVELS = ['facile', 'moyen', 'difficile'];

/**
 * @param {1|2} seat
 * @param {number} [seed] un joueur chanceux peut gagner, surtout à Hordes
 */
export function testRobot(file, seat, seed = 4) {
	LEVELS.forEach((name, level) => testLevel(file, { seat, seed, name, level }));
}

function testLevel(file, { seat, seed, name, level }) {
	test(`${file} : le robot ${name} suit les règles, et bat un joueur qui clique n'importe où`, async () => {
		const match = await startRobotMatch(file, { level, seed, seat });
		await playGame(file, match, { seed, pause: 20 });
		await match.wait(400);

		const { computer, log } = match;
		assert.deepEqual(computer.client.errors, []);
		assert.deepEqual(computer.last('showResult'), [{ reason: 'finished', won: false }]);
		assert.equal(match.victories, 0);
		if (file !== NOT_JUDGED) {
			const items = log.flatMap(([, message]) => JSON.parse(message)[1]);
			const [, data, seeds] = items.find(([type]) => type === 'init');
			const start = JSON.stringify({ data, seeds });
			const duel = { id: file, gameId: GAMES[file], options: [], start };
			let ruling;
			for (let count = 1; count <= log.length; count++) ruling = await judge.rule(duel, log.slice(0, count));
			assert.deepEqual([ruling.verdict, ruling.result], ['allowed', 3 - seat]);
		}
	});
}

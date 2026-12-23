import assert from 'node:assert/strict';
import { test } from 'node:test';
import { playGame, startRobotMatch } from '../support/match.js';
import { testRobot } from '../support/robots.js';

testRobot('ferme', 2);
testRobot('hordes', 1, 10);

test('hordes : une victoire contre le robot est dite une fois au site', async () => {
	const seed = 16;
	const match = await startRobotMatch('hordes', { seed, seat: 1 });
	await playGame('hordes', match, { seed, pause: 20 });
	await match.wait(400);
	assert.deepEqual(match.computer.last('showResult'), [{ reason: 'finished', won: true }]);
	assert.equal(match.victories, 1);
});

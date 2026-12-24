import assert from 'node:assert/strict';
import { test } from 'node:test';
import { joinQueue } from '../../server/game/matchmaker.mjs';
import { saveSetting } from '../../server/game/settings.mjs';
import { excludes, includes } from '../support/markup.js';
import { idOf, openSite } from '../support/site.js';

const site = openSite();
const NOTHING = { caps: 0, limit: 0 };

const start = (level = 0) => site.json('Alice', 'POST', `robot/start?level=${level}`);
const win = () => site.json('Alice', 'POST', 'robot/win');
async function beatRobot(level) {
	await start(level);
	await site.wait(30);
	return (await win()).caps;
}

test('un robot plus fort rapporte plus de caps', async () => {
	assert.deepEqual(await start(2), { caps: 3, limit: 10 });
	for (const [level, caps] of [[0, 1], [1, 2], [2, 3], [99, 3]]) assert.equal(await beatRobot(level), caps, `niveau ${level}`);
	assert.equal((await site.purse('Alice')).caps, 9);
	includes(await site.visit('Alice', 'game/1'), '1 caps en facile, 2 en moyen et 3 en difficile');
	includes(await site.visit('Alice', 'help/prizeTokens'), 'contre un robot');
});
test('les caps du jour sont limités', async () => {
	await saveSetting('robot_caps', 5);
	assert.equal(await beatRobot(2), 3);
	assert.deepEqual(await start(2), { caps: 2, limit: 5 }, 'ce qui reste');
	assert.equal(await beatRobot(2), 2);
	assert.equal(await beatRobot(2), 0);
	await site.wait(86_400);
	assert.equal(await beatRobot(2), 3, 'même avant la boisson du jour');
	assert.equal((await site.purse('Alice')).caps, 8);
});
test('les administrateurs changent ces valeurs', async () => {
	await saveSetting('robot_hard_caps', 7);
	assert.equal(await beatRobot(2), 7);
	await saveSetting('robot_caps', 0);
	assert.deepEqual(await start(2), NOTHING);
	assert.equal(await beatRobot(2), 0);
	includes(await site.visit('Alice', 'game/1'), 'ne compte pas dans les classements."');
	excludes(await site.visit('Alice', 'help/prizeTokens'), 'robot');
});
test('une partie rapporte ses caps une fois', async () => {
	assert.equal((await win()).caps, 0, "aucune partie n'a commencé");
	await start();
	await site.wait(5);
	assert.equal((await win()).caps, 0, 'personne ne joue si vite');
	assert.equal((await win()).isShort, true);
	await site.wait(20);
	assert.equal((await win()).caps, 0, 'moins de 30 secondes');
	await site.wait(10);
	assert.equal((await win()).caps, 1);
	assert.equal((await win()).caps, 0, 'la même partie');
	assert.equal((await site.purse('Alice')).caps, 1);
});
test("les administrateurs choisissent quand vient un robot", async () => {
	includes(await site.visit('Alice', 'game/1'), 'après 5 secondes');
	await saveSetting('robot_delay', 1);
	const page = await site.visit('Alice', 'game/1');
	includes(page, 'data-robot-delay="1"');
	includes(page, 'après 1 seconde,');
	await saveSetting('robot_delay', 0);
	includes(await site.visit('Alice', 'game/1'), 'tout de suite');
	// La file des joueurs sans sucre passe toujours avant le robot.
	await joinQueue(idOf('Alice'));
	assert.ok((await site.json('Bob', 'POST', 'duel/search/5')).duel);
});

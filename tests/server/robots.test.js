import assert from 'node:assert/strict';
import { test } from 'node:test';
import { saveSetting } from '../../server/game/settings.mjs';
import { excludes, includes } from '../support/markup.js';
import { openSite } from '../support/site.js';

const site = openSite();
const NOTHING = { caps: 0, limit: 0 };

const tell = what => site.json('Alice', 'POST', `robot/${what}`);
async function beatRobot() {
	await tell('start');
	await site.wait(30);
	return (await tell('win')).caps;
}

test("les robots ne donnent rien d'abord", async () => {
	assert.deepEqual(await tell('start'), NOTHING);
	await site.wait(60);
	assert.deepEqual(await tell('win'), NOTHING);
	assert.equal((await site.purse('Alice')).caps, 0);
	includes(await site.visit('Alice', 'game/1'), 'ne coûte pas de sucre et ne compte pas.');
	excludes(await site.visit('Alice', 'help/prizeTokens'), 'robot');
});
test("les administrateurs choisissent les caps d'une journée", async () => {
	await saveSetting('robot_caps', 3);
	await saveSetting('victory_caps', 2);
	includes(await site.visit('Alice', 'game/1'), 'gagner 3 caps par jour');
	includes(await site.visit('Alice', 'help/prizeTokens'), 'contre un robot');
	assert.equal(await beatRobot(), 2);
	assert.deepEqual(await tell('start'), { caps: 1, limit: 3 }, 'ce qui reste');
	assert.equal(await beatRobot(), 1);
	assert.deepEqual(await tell('start'), { caps: 0, limit: 3 });
	assert.equal(await beatRobot(), 0);
	assert.equal((await site.purse('Alice')).caps, 3);
	await site.wait(86_400);
	assert.equal(await beatRobot(), 2, 'même avant la boisson du jour');
	assert.equal((await site.purse('Alice')).caps, 5);
	await saveSetting('robot_caps', 0);
	assert.equal(await beatRobot(), 0);
});
test('les robots ne donnent rien quand les victoires non plus', async () => {
	await saveSetting('robot_caps', 3);
	await saveSetting('victory_caps', 0);
	assert.deepEqual(await tell('start'), NOTHING);
	excludes(await site.visit('Alice', 'game/1'), 'caps par jour');
});
test('une partie rapporte ses caps une fois', async () => {
	await saveSetting('robot_caps', 10);
	assert.equal((await tell('win')).caps, 0, "aucune partie n'a commencé");
	await tell('start');
	await site.wait(5);
	assert.equal((await tell('win')).caps, 0, 'personne ne joue si vite');
	await site.wait(10);
	assert.equal((await tell('win')).caps, 1);
	assert.equal((await tell('win')).caps, 0, 'la même partie');
	assert.equal((await site.purse('Alice')).caps, 1);
});

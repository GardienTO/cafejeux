import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Robot } from '../../public/js/play/robots/index.js';
import { X, Y } from '../../public/js/play/robots/choices.js';
import { shoot } from '../../public/js/play/robots/marbil-table.js';
import { Battle, JUMP } from '../../public/js/play/robots/miniwar-battle.js';
import { IMAGE_MS } from '../support/duel.js';
import { GAMES, createRandom, startMatch } from '../support/match.js';

const [EASY, MEDIUM, HARD] = [0, 1, 2];

/** Deux robots l'un contre l'autre : `levels` est dans l'ordre des joueurs. */
async function startRobots(file, levels, seed) {
	const match = await startMatch(file, { seed });
	const random = createRandom(seed);
	const robots = match.clients.map(
		(client, i) => new Robot({ game: GAMES[file], player: i + 1, client, bridge: match.bridge, level: levels[i], random }),
	);
	return {
		match,
		async play(isDone) {
			for (let image = 0; image < 40_000 && !isDone(); image++) {
				await match.wait(1);
				robots.forEach(robot => robot.tick(IMAGE_MS));
			}
			assert.deepEqual(
				match.clients.flatMap(({ errors }) => errors),
				[],
			);
		},
	};
}

for (const file of ['amonite', 'ferme', 'magmax', 'marbil', 'miniwar', 'quat', 'trifus']) {
	test(`${file} : le robot difficile bat le robot facile, même s'il joue en second`, async () => {
		const victories = [0, 0];
		// Deux victoires sur trois : le facile a parfois de la chance.
		for (let seed = 1; Math.max(...victories) < 2; seed++) {
			const { match, play } = await startRobots(file, [EASY, HARD], seed);
			await play(() => match.clients.every(({ screen }) => screen !== null));
			const winner = match.clients.findIndex(({ screen }) => screen === 'won');
			assert.notEqual(winner, -1);
			victories[winner]++;
		}
		assert.equal(victories[1], 2);
	});
}

test('marbil : le robot prévoit la table après un tir', async () => {
	const { match, play } = await startRobots('marbil', [EASY, MEDIUM], 2);
	const read = () =>
		Array.from(match.clients[0].program['{p39']['9Z(8'], ball => ({ x: ball[X], y: ball[Y], color: ball['*J}8)'] }));
	const { send } = match.bridge;
	const tables = [];
	let expected = null;
	match.bridge.send = function (player, data, isTurnDone) {
		const places = read();
		tables.push([expected ?? places, places]);
		const [, , angle, power] = data;
		expected = shoot(places, { angle: angle / 10_000, power: power / 10_000 }, player).balls;
		return send.call(this, player, data, isTurnDone);
	};
	await play(() => tables.length > 6 || match.clients.some(({ screen }) => screen !== null));
	const round = balls => balls.map(({ x, y, color }) => [x.toFixed(6), y.toFixed(6), color]);
	assert.ok(tables.length > 3);
	tables.forEach(([wanted, real]) => assert.deepEqual(round(wanted), round(real)));
});

test('miniwar : le robot prévoit où un cosmo retombe', async () => {
	const { match, play } = await startRobots('miniwar', [EASY, EASY], 3);
	const isFighting = () => match.clients[0].canPlay && match.clients.every(({ program }) => !program['*vYBP']);
	await play(isFighting);
	const [client] = match.clients;
	const cosmo = client.program['06j}d'];
	for (const side of [-0.7, 0.4, 0, 0.7, -0.4]) {
		const { angle, place } = client.stage.interrupt(() => {
			const battle = new Battle(client.program);
			const me = battle.cosmos.find(one => one.cosmo === cosmo);
			return { angle: me.angle + side, place: battle.launch(me, me.angle + side, JUMP, true) };
		});
		if (place === null) {
			continue;
		}
		match.bridge.send(1, ['robot', 4, angle, JUMP], false);
		await match.wait(2);
		for (let image = 0; image < 500 && !client.canPlay; image++) {
			await match.wait(1);
		}
		assert.deepEqual([cosmo[X], cosmo[Y]], [place.x, place.y]);
	}
});

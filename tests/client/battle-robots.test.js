import assert from 'node:assert/strict';
import { test } from 'node:test';
import { startRobotMatch } from '../support/match.js';
import { testRobot } from '../support/robots.js';

testRobot('magmax', 2);
testRobot('marbil', 1);
testRobot('miniwar', 2);

test('marbil : un clic sur la bille blanche ne gâche pas le tour', async () => {
	const match = await startRobotMatch('marbil', { seed: 3, seat: 1 });
	const { computer } = match;
	const { client } = computer;
	while (!client.canPlay) {
		await match.wait(1);
	}
	const ball = client.program['4,01'];
	const [x, y] = [ball['(('], ball[')(']];
	const click = async (toX, toY) => {
		assert.ok(client.move(toX, toY));
		await match.wait(2);
		client.press();
		client.release();
		await match.wait(2);
	};
	const sent = match.log.length;
	await click(x, y);
	await click(x + 8, y - 8);
	assert.equal(match.log.length, sent);
	assert.ok(client.canPlay);
	assert.match(computer.last('addMessage')[0], /^Votre souris est sur la bille/);
	assert.equal(computer.events.filter(([name]) => name === 'addMessage').length, 1, 'la page le dit une fois');

	// Depuis la bille, le joueur peut aussi tirer la flèche.
	client.move(x, y);
	client.press();
	client.move(x < 150 ? x + 90 : x - 90, y);
	await match.wait(2);
	client.release();
	await match.wait(2);
	assert.ok(match.log.length > sent, 'le tir est joué');
	await match.wait(10);
	assert.ok(Math.abs(ball['(('] - x) > 20, 'la bille bouge');
	assert.deepEqual(client.errors, []);
});

/** Anticorp's contre le robot, une fois que le joueur tient un second cosmo : le premier va seul à sa place. */
async function holdSecondCosmo(seat) {
	const match = await startRobotMatch('miniwar', { seed: 4, seat });
	const { client } = match.computer;
	const click = () => {
		client.press();
		client.release();
	};
	const take = async () => {
		while (match.active !== client || !client.move(150, 15)) {
			await match.wait(1);
		}
		click();
		client.move(150, 150);
		await match.wait(20);
	};
	await take();
	await take();
	return { match, client, click, take, cosmos: () => client.program['=7c+G'] };
}

test('miniwar : le cosmo tenu ne prend jamais le clic qui le pose', async () => {
	const { match, client, click, cosmos } = await holdSecondCosmo(1);
	assert.equal(cosmos().length, 2);
	const places = [];
	// Ni les bords, où la vue bouge, ni la petite carte.
	for (let y = 45; y < 170; y += 8) {
		for (let x = 45; x < 255; x += 8) {
			client.move(x, y);
			await match.wait(2);
			// Le programme montre par l'opacité du cosmo s'il accepte la place.
			if (cosmos().at(-1)['-iB=']._alpha > 99) {
				assert.ok(client.move(x, y), `un clic est possible en ${x}, ${y}`);
				places.push([x, y]);
			}
		}
	}
	assert.ok(places.length > 100);

	const sent = match.log.length;
	client.move(...places[places.length >> 1]);
	await match.wait(2);
	click();
	await match.wait(5);
	assert.ok(match.log.length > sent, 'le cosmo est posé');
	assert.deepEqual(client.errors, []);
});

test('miniwar : la zone est visible quand le joueur prend un cosmo, même vite', async () => {
	const { match, client, click, take, cosmos } = await holdSecondCosmo(2);
	client.move(150, 150);
	await match.wait(5);
	click();
	// La vue va au cosmo du robot, puis revient.
	await take();
	assert.equal(cosmos().length, 3);
	const view = client.program['(KA'];
	const [x, y] = [cosmos()[0]['(('] + view._x, cosmos()[0][')('] + view._y];
	assert.ok(Math.hypot(x - 150, y - 150) < 60, `le premier cosmo est en ${x}, ${y}`);
	assert.deepEqual(client.errors, []);
});

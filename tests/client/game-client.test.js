import { createCanvas } from '@napi-rs/canvas';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { platform } from '../../public/js/stage/platform.js';
import { Bridge } from '../../public/js/play/bridge.js';
import { TRIFUS } from '../../public/js/play/games.js';
import { playGame, startMatch } from '../support/match.js';
import { page } from '../support/page.js';
import { animations } from '../support/stage.js';

const pixel = (client, x, y) => {
	const canvas = createCanvas(300, 300);
	client.stage.render(canvas, [1, 0, 0]);
	return [...canvas.getContext('2d').getImageData(x, y, 1, 1).data.slice(0, 3)];
};

test('une partie entière sur un écran partagé', async () => {
	const match = await startMatch('marbil', { seed: 1 });
	await match.wait(120);
	await playGame('marbil', match, { seed: 1 });
	await match.wait(200);
	assert.deepEqual(
		match.clients.flatMap(({ errors }) => errors),
		[],
	);
	assert.deepEqual(match.clients.map(({ screen }) => screen).toSorted(), ['lost', 'won']);
	assert.equal(match.events.filter(([name]) => name === 'over').length, 2);
});

test('dans le prototype de Boum, seul le premier joueur choisit le terrain', async () => {
	const match = await startMatch('boum');
	const [alice, bob] = match.clients;
	await match.wait(120);
	const [red, green, blue] = pixel(alice, 112, 150);
	assert.ok(blue > red && red > green, "les boutons sont dessinés avant l'arrivée de la souris");
	assert.deepEqual(
		[alice, bob].map(client => client.move(180, 150)),
		[true, false],
	);
	await playGame('boum', match, { steps: 60 });
	assert.deepEqual([...alice.errors, ...bob.errors], []);
});

test("le prototype d'Utopiz démarre", async () => {
	const match = await startMatch('utopiz');
	await match.wait(120);
	await playGame('utopiz', match, { steps: 60 });
	assert.deepEqual(
		match.clients.flatMap(({ errors }) => errors),
		[],
	);
	assert.ok(match.last('showTurn') !== undefined);
});

test("l'écran de fin dit pourquoi la partie s'est arrêtée", async () => {
	const {
		clients: [alice, bob],
		wait,
	} = await startMatch('quat');
	await wait(120);
	alice.stop(2, true);
	bob.stop(2, true);
	await wait(60);
	assert.deepEqual([alice.screen, bob.screen], ['lost', 'won']);
	assert.deepEqual([...alice.errors, ...bob.errors], []);
	assert.notDeepEqual(pixel(alice, 150, 150), pixel(bob, 150, 150));
});

test("la page montre les deux clients d'une partie", async () => {
	page.install();
	const { createClient } = await import('../../public/js/play/client/index.js');
	const { loadLibrary } = await import('../../public/js/stage/host.js');
	// Connus d'avance : le temps du disque ne compte pas.
	await Promise.all(['games/trifus', 'end-screen'].map(loadLibrary));

	const turns = [];
	const elements = [];
	const bridge = new Bridge({
		names: ['Alice', 'Bob'],
		client: player => elements[player - 1],
		showTurn: player => turns.push(player),
		start() {},
		showColors() {},
		showInfos() {},
		addMessage() {},
		win() {},
		over() {},
	});
	for (const player of [1, 2]) {
		const settings = { bridge, game: TRIFUS, file: 'trifus', names: ['Alice', 'Bob'], options: [], player };
		elements.push(Object.assign(new page.elements['game-client'](), { settings, isConnected: true }));
	}
	assert.equal(createClient({ player: 1 }).settings.player, 1);
	await elements[0].connectedCallback();
	await page.wait(30);
	assert.deepEqual(
		elements.map(({ isStarted }) => isStarted),
		[false, false],
		"le premier attend l'autre",
	);
	await elements[1].connectedCallback();
	await page.wait(120);
	assert.deepEqual(
		elements.map(({ isStarted }) => isStarted),
		[true, true],
	);

	const [canvas] = elements[0].firstElementChild.children;
	for (let i = 0; i < 400 && turns.length === 0; i++) {
		const place = { clientX: 100 + ((i * 67) % 300), clientY: 50 + ((i * 41) % 300) };
		page.send(canvas, 'pointermove', place);
		await page.wait(2);
		if (canvas.style.cursor === 'pointer') {
			page.send(canvas, 'pointerdown', place);
			page.send(canvas, 'pointerup', place);
			await page.wait(20);
		}
	}
	assert.deepEqual(turns, [2]);
	elements.forEach(element => element.disconnectedCallback());
	assert.equal(page.frames.length, 0);
});

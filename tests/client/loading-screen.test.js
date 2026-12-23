import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Bridge } from '../../public/js/play/bridge.js';
import { MARBIL } from '../../public/js/play/games.js';
import { page } from '../support/page.js';
import '../support/stage.js';

page.install();
const { createClient, loadFiles } = await import('../../public/js/play/client/index.js');
const element = page.elements['game-client'];
document.createElement = (create => name => (name === 'game-client' ? new element() : create(name)))(document.createElement);
await loadFiles('marbil');

/** Met dans la page le jeu du second joueur, qui attend le premier. */
function openGame() {
	const names = ['Alice', 'Bob'];
	const view = { names, client: () => client, start() {}, showTurn() {}, showColors() {} };
	const bridge = new Bridge(view, { seat: 2 });
	const client = createClient({ bridge, game: MARBIL, file: 'marbil', player: 2, names, options: [] });
	client.isConnected = true;
	return { bridge, client, ready: client.connectedCallback() };
}

/** En centièmes de la taille du canvas. */
function colorAt(canvas, x, y) {
	const place = [canvas.width, canvas.height].map((length, i) => Math.floor((length * [x, y][i]) / 100));
	return [...canvas.getContext('2d').getImageData(...place, 1, 1).data];
}

test("la machine à café du chargeur d'origine reste jusqu'au début du jeu", async () => {
	const { bridge, client, ready } = openGame();
	await new Promise(resolve => setTimeout(resolve, 100));
	await page.wait(3);
	const [place, cover] = client.children;
	const [machine] = cover.children;
	assert.deepEqual(place.children, [], "le jeu n'arrive pas aussitôt, même si ses fichiers sont connus");
	assert.deepEqual(colorAt(machine, 50, 2), [241, 224, 212, 255]);
	assert.deepEqual(colorAt(machine, 44, 65), [200, 122, 72, 255], 'la machine');

	await ready;
	await page.wait(10);
	assert.equal(place.children.length, 1);
	assert.ok(!client.isStarted);
	assert.equal(client.children.length, 2, "elle reste tant que l'autre joueur n'est pas là");

	bridge.receive(['init', ['-5;Q', 0, Array.from({ length: 12 }, (_, i) => [20 + 22 * i, 100])], null]);
	await page.wait(10);
	assert.ok(client.isStarted);
	assert.deepEqual(client.children, [place]);
	assert.equal(page.frames.length, 1, 'seul le jeu est encore dessiné');
	client.disconnectedCallback();
	assert.equal(page.frames.length, 0);
});

test('rien ne continue si le joueur part pendant le chargement', async () => {
	const { client, ready } = openGame();
	client.isConnected = false;
	client.disconnectedCallback();
	await ready;
	assert.equal(client.children.flatMap(({ children }) => children).length, 0);
	assert.equal(page.frames.length, 0);
});

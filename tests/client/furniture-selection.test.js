import assert from 'node:assert/strict';
import { test } from 'node:test';
import { play } from '../support/stage.js';

const CONTROL = 17;
const ESCAPE = 27;
const SPACE = 32;
const MILK = 0xfff3dc;
const RED = 0xff0000;
const FURNITURE = /^mc_(?:chairs|tables|various)$/;
const SAVE = [50, 56];
const FLOOR = [30, 320];
/** Autour de la table ovale de la salle par défaut et de ses chaises. */
const OVAL = [
	[55, 160],
	[195, 250],
];

/** Éditeur de la salle par défaut : 2 tables, 10 chaises, et ce que les joueurs ne peuvent pas déplacer. */
async function openEditor() {
	const sent = [];
	const room = await play('rooms', {
		width: 420,
		height: 350,
		variables: { gid: '1', raw: '', date: '2026-01-10 12:00:00', seed: '1', inv: 'Hae4' },
		host: {
			call: () => null,
			openUrl: () => {},
			request: async (url, { body } = {}) => {
				sent.push(String(body ?? url));
				return { status: 200, text: 'ok' };
			},
		},
	});
	const { stage, wait } = room;
	await wait(80);
	const pieces = [];
	const look = node =>
		(node.children ?? []).forEach(child => {
			if (FURNITURE.test(child.symbolName)) {
				pieces.push(child);
			}
			look(child);
		});
	look(stage.root);
	const act = async action => {
		stage.interrupt(action);
		await wait(2);
	};
	return {
		...room,
		sent,
		pieces,
		places: () => pieces.map(({ matrix }) => matrix.slice(4).map(twips => twips / 20)),
		/** Lumière fixe : celle du meuble sous la souris clignote. */
		lit: (color = MILK) => pieces.filter(({ face: { filters } }) => filters?.[0]?.color === color && filters[0].blurX === 4),
		move: (x, y) => act(() => stage.pointer.move(x * 20, y * 20)),
		press: () => act(() => stage.pointer.press()),
		release: () => act(() => stage.pointer.release()),
		hold: key => act(() => stage.keyboard.press(key)),
		letGo: key => act(() => stage.keyboard.release(key)),
		async choose([from, to]) {
			await this.move(...from);
			await this.press();
			await this.move(...to);
			await this.release();
		},
	};
}

function findMoves(before, after) {
	return after.map(([x, y], i) => [x - before[i][0], y - before[i][1]]).filter(([x, y]) => x !== 0 || y !== 0);
}

test('un rectangle choisit des meubles, qui bougent ensemble', async () => {
	const editor = await openEditor();
	const before = editor.places();
	await editor.choose(OVAL);
	assert.equal(editor.lit().length, 7, 'la table et ses six chaises');

	await editor.move(110, 200);
	await editor.press();
	await editor.move(110, 236);
	await editor.release();
	const moves = findMoves(before, editor.places());
	assert.deepEqual(moves, Array(7).fill([0, 36]), 'ils gardent leur place autour de la table');

	await editor.move(...FLOOR);
	assert.deepEqual(findMoves(before, editor.places()), moves, 'plus personne ne les tient');
	assert.equal(editor.lit().length, 7, 'ils peuvent rebouger');
	await editor.press();
	await editor.release();
	assert.equal(editor.lit().length, 0, 'un clic au sol ne choisit rien');
	assert.deepEqual(editor.errors, []);
});

test('les meubles suivent aussi la souris entre deux clics', async () => {
	const editor = await openEditor();
	const before = editor.places();
	await editor.choose(OVAL);
	await editor.move(110, 200);
	await editor.press();
	await editor.release();
	await editor.move(110, 236);
	assert.equal(findMoves(before, editor.places()).length, 7);
	await editor.press();
	await editor.release();
	await editor.move(200, 300);
	assert.deepEqual(findMoves(before, editor.places()), Array(7).fill([0, 36]));
});

test("les meubles choisis ne vont ni sur un autre, ni dans le bar, ni hors de l'écran", async () => {
	// Sur la table ronde, sur le bar, et sous le bas.
	for (const [x, y] of [
		[280, 190],
		[60, 100],
		[110, 345],
	]) {
		const editor = await openEditor();
		const before = editor.places();
		await editor.choose(OVAL);
		await editor.move(110, 200);
		await editor.press();
		await editor.move(x, y);
		assert.ok(editor.lit(RED).length > 0, `quelque chose est rouge en ${x}, ${y}`);
		await editor.release();
		await editor.press();
		await editor.release();
		await editor.move(110, 236);
		assert.deepEqual(findMoves(before, editor.places()), Array(7).fill([0, 36]), 'la souris les tient encore');
		assert.equal(editor.lit(RED).length, 0);

		await editor.hold(ESCAPE);
		assert.deepEqual(editor.places(), before, 'tous reviennent');
		await editor.move(...FLOOR);
		assert.equal(editor.lit().length, 7);
		await editor.hold(ESCAPE);
		assert.equal(editor.lit().length, 0);
	}
});

test('enregistrer remet en place les meubles pas encore posés', async () => {
	const [untouched, held] = [await openEditor(), await openEditor()];
	await held.choose(OVAL);
	await held.move(110, 200);
	await held.press();
	await held.move(...SAVE);
	for (const editor of [untouched, held]) {
		await editor.release();
		await editor.move(...SAVE);
		await editor.press();
		await editor.release();
		await editor.wait(5);
		assert.equal(editor.sent.length, 1);
		assert.deepEqual(editor.errors, []);
	}
	assert.deepEqual(held.places(), untouched.places());
	assert.deepEqual(held.sent, untouched.sent);
});

/** Chaque rectangle a cinq parties. */
function countRectangles(node) {
	return (node.children ?? []).reduce((sum, child) => sum + countRectangles(child), node.name === 'part0' ? 1 : 0);
}

test('un rectangle disparaît même si le navigateur oublie la fin du clic', async () => {
	const editor = await openEditor();
	await editor.move(55, 160);
	await editor.press();
	await editor.move(195, 250);
	assert.equal(countRectangles(editor.stage.root), 1);
	await editor.move(...FLOOR);
	await editor.press();
	await editor.move(200, 300);
	assert.equal(countRectangles(editor.stage.root), 1);
	await editor.release();
	assert.equal(countRectangles(editor.stage.root), 0);
});

test("un rectangle prend les meubles qu'il touche, et un clic ne prend rien", async () => {
	const editor = await openEditor();
	// Les chaises de gauche ne sont que touchées.
	await editor.choose([
		[195, 250],
		[82, 160],
	]);
	assert.equal(editor.lit().length, 7);
	await editor.choose([FLOOR, FLOOR]);
	assert.equal(editor.lit().length, 0);
});

test('Ctrl ajoute des meubles au choix, ou en retire', async () => {
	const editor = await openEditor();
	await editor.choose(OVAL);
	await editor.hold(CONTROL);
	await editor.choose([
		[230, 140],
		[360, 245],
	]);
	assert.equal(editor.lit().length, 12, 'la table ronde et ses quatre chaises aussi');
	await editor.move(110, 200);
	await editor.press();
	await editor.release();
	await editor.letGo(CONTROL);
	await editor.move(...FLOOR);
	assert.equal(editor.lit().length, 11);
});

test('un meuble reste où le joueur le prend', async () => {
	// Sur la table ovale, loin de sa dernière case, puis sur le dossier d'une chaise.
	for (const [x, y] of [
		[110, 180],
		[140, 190],
		[92, 160],
	]) {
		const editor = await openEditor();
		const before = editor.places();
		const click = async () => {
			await editor.press();
			await editor.release();
		};
		await editor.move(x, y);
		await click();
		assert.deepEqual(editor.places(), before, 'il ne bouge pas quand on le prend');
		await editor.move(x, y + 90);
		assert.deepEqual(findMoves(before, editor.places()), [[0, 90]]);
		await editor.move(x, y);
		await click();
		await editor.move(...FLOOR);
		assert.deepEqual(editor.places(), before, 'il peut être remis');
		assert.deepEqual(editor.errors, []);
	}
});

test('un meuble garde sa lumière tant que le joueur le tient', async () => {
	const editor = await openEditor();
	await editor.move(110, 180);
	await editor.press();
	await editor.release();
	const numbers = color => editor.lit(color).map(piece => editor.pieces.indexOf(piece));
	const table = numbers();
	assert.equal(table.length, 1);
	await editor.move(105, 270);
	assert.deepEqual(numbers(), table);
	// Sur l'autre table.
	await editor.move(290, 180);
	assert.deepEqual(numbers(RED), table);
	assert.deepEqual(numbers(), []);
	await editor.move(105, 270);
	await editor.press();
	await editor.release();
	await editor.move(...FLOOR);
	assert.equal(editor.lit().length, 0, 'il est posé');
	assert.deepEqual(editor.errors, []);
});

test('un meuble tourne sous la souris', async () => {
	const editor = await openEditor();
	const [x, y] = [110, 180];
	await editor.move(x, y);
	await editor.press();
	await editor.release();
	const start = editor.places();
	await editor.hold(SPACE);
	await editor.letGo(SPACE);
	assert.equal(findMoves(start, editor.places()).length, 1);
	// Encore un demi-tour : il revient à la même place.
	await editor.hold(SPACE);
	await editor.letGo(SPACE);
	assert.deepEqual(editor.places(), start);
});

test("l'éditeur déplace encore un seul meuble", async () => {
	const editor = await openEditor();
	const before = editor.places();
	await editor.choose(OVAL);
	await editor.move(300, 190);
	await editor.press();
	assert.equal(editor.lit().length, 1, 'seulement celui qui est tenu');
	await editor.release();
	// Même avec Ctrl, le second clic le pose.
	await editor.move(300, 300);
	assert.equal(findMoves(before, editor.places()).length, 1);
	await editor.hold(CONTROL);
	await editor.press();
	await editor.release();
	await editor.letGo(CONTROL);
	const after = editor.places();
	await editor.move(200, 300);
	assert.deepEqual(editor.places(), after);
});

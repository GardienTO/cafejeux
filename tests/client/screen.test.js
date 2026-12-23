import { createCanvas } from '@napi-rs/canvas';
import assert from 'node:assert/strict';
import { afterEach, beforeEach, mock, test } from 'node:test';
import { Screen, chooseDensity } from '../../public/js/stage/screen.js';
import { startMatch } from '../support/match.js';

const names = ['document', 'window', 'requestAnimationFrame', 'cancelAnimationFrame', 'IntersectionObserver', 'ResizeObserver'];
let saved;
let canvas;
let draw;

function openPage(box, devicePixelRatio = 1) {
	globalThis.window = { devicePixelRatio };
	globalThis.ResizeObserver = class {
		constructor(tell) {
			this.observe = () => tell([{ contentRect: box }]);
		}
	};
	globalThis.document = {
		createElement() {
			canvas = createCanvas(1, 1);
			const listeners = {};
			return Object.defineProperties(canvas, {
				style: { value: {} },
				getBoundingClientRect: { value: () => box },
				addEventListener: { value: (type, listener) => (listeners[type] = listener) },
				listeners: { value: listeners },
			});
		},
	};
}

beforeEach(() => {
	saved = Object.fromEntries(names.map(name => [name, globalThis[name]]));
	globalThis.requestAnimationFrame = action => (draw = action);
	globalThis.cancelAnimationFrame = () => {};
	globalThis.IntersectionObserver = class {
		observe() {}
	};
});

afterEach(() => Object.assign(globalThis, saved));

test('la souris est où la scène est montrée, même étirée', () => {
	openPage({ left: 10, top: 20, width: 600, height: 300 });
	const places = [];
	const pointer = { cursor: 'default', move: (x, y) => places.push([x / 20, y / 20]) };
	const stage = { width: 300, height: 320, pointer, keyboard: {}, interrupt: action => action() };
	new Screen(stage, { replaceChildren() {} });

	canvas.listeners.pointermove({ clientX: 10, clientY: 20 });
	canvas.listeners.pointermove({ clientX: 310, clientY: 170 });
	canvas.listeners.pointermove({ clientX: 610, clientY: 320 });

	assert.deepEqual(places, [
		[0, 0],
		[150, 160],
		[300, 320],
	]);
});

test("la fin d'un clic est toujours dite, une seule fois", () => {
	openPage({ left: 0, top: 0, width: 300, height: 300 });
	const told = [];
	const note = name => () => told.push(name);
	const pointer = { cursor: 'default', move() {}, press: note('press'), release: note('release'), leave() {} };
	const keyboard = { hold() {}, releaseAll: note('keys') };
	new Screen({ width: 300, height: 300, pointer, keyboard, interrupt: action => action() }, { replaceChildren() {} });
	Object.assign(canvas, { setPointerCapture() {}, focus() {} });
	const { listeners } = canvas;
	const send = (type, values) => listeners[type]({ clientX: 1, clientY: 1, button: 0, preventDefault() {}, ...values });
	const press = () => send('pointerdown', { buttons: 1 });
	const expect = (...names) => assert.deepEqual(told.splice(0), names);

	press();
	send('pointermove', { button: -1, buttons: 1 });
	expect('press');
	send('pointerup', { buttons: 0 });
	send('lostpointercapture');
	send('pointermove', { button: -1, buttons: 0 });
	expect('release');

	press();
	send('pointermove', { button: -1, buttons: 0 });
	send('pointerup', { buttons: 0 });
	expect('press', 'release');

	// Le bouton droit est encore enfoncé.
	press();
	send('pointermove', { buttons: 2 });
	expect('press', 'release');

	press();
	press();
	send('lostpointercapture');
	expect('press', 'release', 'press', 'release');

	press();
	send('pointercancel');
	expect('press', 'release');

	send('blur');
	expect('keys');
});

test('les jeux remplissent leur cadre carré, sans être déformés', async () => {
	openPage({ left: 0, top: 0, width: 300, height: 300 });
	const {
		clients: [{ stage }],
	} = await startMatch('expanz', { seed: 1 });

	new Screen(stage, { replaceChildren() {} });
	draw(0);

	assert.deepEqual([stage.width, stage.height], [300, 300]);
	assert.deepEqual([canvas.width, canvas.height], [300, 300]);
});

test('le canvas a toujours un nombre entier de pixels par pixel du jeu', () => {
	const densities = [0.5, 1, 1.1, 1.25, 1.5, 1.75, 2, 3].map(scale => chooseDensity(scale));

	assert.deepEqual(densities, [1, 1, 1, 2, 2, 2, 2, 2]);
});

/**
 * Ordinateur qui met ce temps par image, aucun par défaut.
 *
 * @return {number[]}
 */
function drawStage(cost = () => 0) {
	const now = mock.method(performance, 'now', () => time);
	let time = 0;
	const sizes = [];
	const stage = {
		width: 300,
		height: 300,
		pointer: {},
		keyboard: {},
		advance() {},
		render() {
			sizes.push(canvas.width);
			time += cost(canvas.width / 300);
		},
	};
	new Screen(stage, { replaceChildren() {} });
	for (let image = 0; image < 300; image++) {
		draw(image * 16);
	}
	now.mock.restore();
	return [...new Set(sizes)];
}

test('un jeu en plein écran est net', () => {
	for (const [side, width] of [
		[300, 300],
		[600, 600],
		[740, 900],
		[1038, 900],
		[1400, 1200],
		[2100, 1200],
	]) {
		openPage({ left: 0, top: 0, width: side, height: side });
		assert.deepEqual(drawStage(), [width], `en ${side} pixels`);
	}
});

test('un ordinateur trop lent dessine un grand jeu avec moins de pixels', () => {
	openPage({ left: 0, top: 0, width: 1400, height: 1400 });
	assert.deepEqual(
		drawStage(density => density * density),
		[1200, 900, 600],
	);
	assert.deepEqual(
		drawStage(density => density * 2.5),
		[1200, 900],
		'pas moins que nécessaire',
	);
	let images = 0;
	assert.deepEqual(
		drawStage(() => (images++ === 0 ? 1000 : 1)),
		[1200],
		'une seule image longue ne compte pas',
	);
});

test("une erreur dans une image n'arrête pas le jeu", () => {
	openPage({ left: 0, top: 0, width: 300, height: 300 });
	const times = [];
	const stage = {
		width: 300,
		height: 300,
		pointer: {},
		keyboard: {},
		render() {},
		advance(elapsed) {
			times.push(elapsed);
			if (times.length === 2) {
				throw new Error('Une seule fois');
			}
		},
	};
	new Screen(stage, { replaceChildren() {} });

	draw(1000);
	assert.throws(() => draw(1020), /Une seule fois/);
	draw(1040);

	assert.deepEqual(times, [0, 20, 20]);
});

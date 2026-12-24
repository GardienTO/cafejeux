import { createCanvas } from '@napi-rs/canvas';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Bitmap } from '../../public/js/stage/bitmaps.js';
import { NODE } from '../../public/js/stage/faces.js';
import { applyFilter } from '../../public/js/stage/filters.js';
import { ImageNode } from '../../public/js/stage/nodes.js';
import { Spares } from '../../public/js/stage/spares.js';
import { play } from '../support/stage.js';

const WIDTH = 90;
const HEIGHT = 70;

function drawDisc() {
	const context = createCanvas(WIDTH, HEIGHT).getContext('2d');
	context.fillStyle = '#c08040';
	context.arc(45, 35, 16, 0, Math.PI * 2);
	context.fill();
	return context.getImageData(0, 0, WIDTH, HEIGHT);
}

/** L'opacité de chaque pixel est la moyenne de celles d'autour : la définition du filtre, sans raccourci. */
function blurSlowly(values, size, passes) {
	const reach = Math.ceil((size - 1) / 2);
	const weights = Array.from({ length: reach * 2 + 1 }, (_, i) => Math.min(1, (size + 1) / 2 - Math.abs(i - reach)));
	const at = (list, x, y) => (x >= 0 && x < WIDTH && y >= 0 && y < HEIGHT ? list[y * WIDTH + x] : 0);
	const mean = (list, dx, dy) =>
		list.map(
			(_, i) =>
				weights.reduce(
					(sum, weight, j) =>
						sum + weight * at(list, (i % WIDTH) + (j - reach) * dx, Math.floor(i / WIDTH) + (j - reach) * dy),
					0,
				) / size,
		);
	let result = values;
	for (let pass = 0; pass < passes; pass++) {
		result = mean(mean(result, 1, 0), 0, 1);
	}
	return result;
}

const alphaOf = ({ data }) => Array.from({ length: data.length / 4 }, (_, i) => data[i * 4 + 3]);

for (const [size, passes, tolerance] of [
	[2, 1, 1],
	[5, 1, 1],
	[5.5, 3, 1],
	[16, 1, 8],
	[20, 3, 4],
]) {
	test(`un flou de ${size} pixels, ${passes} fois`, () => {
		const image = drawDisc();
		const expected = blurSlowly(alphaOf(image), size, passes);
		applyFilter(image, { type: 'Blur', blurX: size, blurY: size, quality: passes }, 1);
		const worst = Math.max(...alphaOf(image).map((alpha, i) => Math.abs(alpha - expected[i])));
		assert.ok(worst <= tolerance, `écart de ${worst}`);
		const middle = (35 * WIDTH + 45) * 4;
		assert.deepEqual([...image.data.slice(middle, middle + 3)], [0xc0, 0x80, 0x40], 'la couleur reste');
	});
}

test('une lumière entoure le dessin', () => {
	const image = drawDisc();
	applyFilter(image, { type: 'Glow', color: 0x00ff00, alpha: 1, blurX: 9, blurY: 9, strength: 2, quality: 1 }, 1);
	const pixel = (x, y) => [...image.data.slice((y * WIDTH + x) * 4, (y * WIDTH + x) * 4 + 4)];
	assert.deepEqual(pixel(45, 35), [0xc0, 0x80, 0x40, 255]);
	assert.deepEqual(pixel(45 + 18, 35).slice(0, 3), [0, 255, 0]);
	assert.ok(pixel(45 + 18, 35)[3] > 0);
	assert.equal(pixel(45 + 25, 35)[3], 0);
});

test('les effets qui ne changent pas sont gardés', async () => {
	const { stage, wait } = await play('viewer', {
		width: 48,
		height: 70,
		variables: { gfx: '0,0,0,0,0,0,0,0,2,0,0,0,3,0,3,6,6,0', avatarurl: 'avatar', dir: '0' },
	});
	await wait(10);
	const { language, root } = stage;
	const [node] = root.children;
	const blur = () => language.create(language.globals.flash.filters.BlurFilter, 8, 8, 1);
	node.face._xscale = node.face._yscale = 400;
	node.face.filters = [blur()];
	const canvas = createCanvas(48, 70);
	const draw = () => {
		root.touch();
		stage.render(canvas);
		return node.effect;
	};

	const first = draw();
	assert.equal(first.isWhole, false, "seul ce qui se voit d'un si grand effet est fait");
	assert.equal(draw(), first);
	const { version } = root;
	node.face.filters = [blur()];
	assert.equal(root.version, version, 'le même filtre ne change rien');

	node.face._x += 10;
	const second = draw();
	assert.equal(second.isWhole, true, "le reste servira, puisqu'il bouge");
	node.face._x += 10;
	assert.equal(draw(), second);
});

/** Scène avec une seule image, entourée d'une lumière. */
async function showTerrain(size) {
	const { stage } = await play('viewer', {
		width: 200,
		height: 200,
		variables: { gfx: '0,0,0,0,0,0,0,0,2,0,0,0,3,0,3,6,6,0', avatarurl: 'avatar', dir: '0' },
	});
	const { root, language } = stage;
	[...root.children].forEach(child => root.remove(child));
	const terrain = new Bitmap(size, size, true, 0);
	for (let x = 20; x < size; x += 50) {
		terrain.fill(x, 40 + (x % 70), 30, size - 150, 0xff40a060);
	}
	const game = root.face.createEmptyMovieClip('game', 1)[NODE];
	const node = game.face.createEmptyMovieClip('terrain', 1)[NODE];
	node.face.filters = [language.create(language.globals.flash.filters.GlowFilter, 0, 1, 2, 2, 2)];
	const canvas = createCanvas(400, 400);
	const redo = () => node.add(new ImageNode(stage, terrain, false), 0);
	redo();
	return {
		node,
		terrain,
		redo,
		draw() {
			stage.render(canvas, [2, 0, 0]);
			return Buffer.from(canvas.getContext('2d').getImageData(0, 0, 400, 400).data);
		},
	};
}

test("un trou dans un terrain ne refait que les pixels d'autour", async () => {
	const { node, terrain, redo, draw } = await showTerrain(200);
	draw();
	node.face._x += 1;
	const before = draw();
	const { effect } = node;
	assert.equal(effect.isWhole, true);
	assert.equal(terrain.read(80, 145) >>> 24, 0);
	assert.equal(terrain.read(85, 85) >>> 24, 255);

	const hole = new Bitmap(30, 30, true, 0xff000000);
	terrain.draw(hole, [1, 0, 0, 1, 70, 70], [1, 1, 1, 1, 0, 0, 0, 0], 'destination-out', null, false);
	const after = draw();
	assert.equal(terrain.read(85, 85), 0);
	assert.equal(node.effect, effect);
	assert.notDeepEqual(after, before);
	redo();
	assert.ok(draw().equals(after), 'la même image que si tout était refait');
	assert.notEqual(node.effect, effect);
});

test('la vue glisse sur un très grand terrain sans tout refaire', async () => {
	const { node, redo, draw } = await showTerrain(1000);
	draw();
	const { effect } = node;
	assert.equal(effect.isWhole, false);
	for (const [x, y] of [
		[-7, -5],
		[-40, -60],
		[-25, -80],
	]) {
		node.face._x = x;
		node.face._y = y;
		draw();
	}
	const last = draw();
	assert.equal(node.effect, effect);
	redo();
	assert.ok(draw().equals(last), 'la même image que si tout était refait');
	assert.notEqual(node.effect, effect);
});

test('un grand flou est fait sur une image réduite, sans différence visible', async () => {
	const { stage, wait } = await play('viewer', {
		width: 100,
		height: 100,
		variables: { gfx: '0,0,0,0,0,0,0,0,2,0,0,0,3,0,3,6,6,0', avatarurl: 'avatar', dir: '0' },
	});
	await wait(10);
	const { language, root } = stage;
	const [node] = root.children;
	const canvas = createCanvas(200, 200);
	const draw = () => {
		stage.render(canvas, [2, 0, 0]);
		return canvas.getContext('2d').getImageData(0, 0, 200, 200).data;
	};
	node.face.filters = [language.create(language.globals.flash.filters.BlurFilter, 16, 16, 1)];
	const reduced = draw();
	assert.equal(node.effect.step, 4);
	// Une matrice qui ne change rien empêche de réduire l'image.
	const same = language.create(language.globals.flash.filters.ColorMatrixFilter);
	node.face.filters = [...node.face.filters, same];
	const exact = draw();
	assert.equal(node.effect.step, 1);
	const worst = exact.reduce((most, value, i) => Math.max(most, i % 4 === 3 ? Math.abs(value - reduced[i]) : 0), 0);
	assert.ok(worst <= 12, `écart de ${worst}`);
});

test('la réserve sert à beaucoup de petits canvas, sans garder trop de pixels', () => {
	const spares = new Spares({});
	const used = Array.from({ length: 40 }, () => spares.take(50, 50));
	used.forEach(canvas => spares.give(canvas));
	for (let i = 0; i < 40; i++) {
		assert.ok(used.includes(spares.take(45, 48)));
	}
	const large = Array.from({ length: 5 }, () => spares.take(1500, 1000));
	large.forEach(canvas => spares.give(canvas));
	assert.equal(spares.take(1500, 1000), large[1], 'le plus ancien est oublié');
});

test('un décor immobile est dessiné une seule fois', async () => {
	const { node, terrain, draw } = await showTerrain(200);
	const game = node.parent;
	const front = game.face.createEmptyMovieClip('front', 2)[NODE];
	front.add(new ImageNode(node.stage, new Bitmap(20, 20, true, 0xffff0000), false), 0);
	let drawn = 0;
	const { paint } = ImageNode.prototype;
	node.children[0].paint = function count(...values) {
		drawn++;
		paint.apply(this, values);
	};
	const move = images => {
		for (let i = 0; i < images; i++) {
			front.face._x += 1;
			draw();
		}
	};
	node.face.filters = [];
	move(20);
	assert.ok(drawn < 12, `${drawn} dessins`);
	const before = drawn;
	move(20);
	assert.equal(drawn, before);

	game.face._x += 3;
	draw();
	assert.equal(drawn, before + 1, 'toute la scène tremble');
	terrain.fill(0, 0, 200, 200, 0xff0000ff);
	const pixels = draw();
	assert.equal(drawn, before + 2);
	assert.deepEqual([...pixels.subarray(-4)], [0, 0, 255, 255], 'un changement se voit aussitôt');
});

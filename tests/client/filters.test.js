import { createCanvas } from '@napi-rs/canvas';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { NODE } from '../../public/js/stage/faces.js';
import { applyFilter } from '../../public/js/stage/filters.js';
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

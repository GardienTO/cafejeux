import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

/** Canvas qui ne dessine rien. Le sol de Miniwar est plein sous y = 150. */
function createCanvas() {
	const canvas = { width: 0, height: 0 };
	let depth = 0;
	const gradient = { addColorStop() {} };
	const context = new Proxy(
		{
			canvas,
			globalAlpha: 1,
			save: () => (depth += 1),
			restore: () => {
				depth -= 1;
				assert.ok(depth >= 0, 'restore() sans save()');
			},
			createLinearGradient: () => gradient,
			createRadialGradient: () => gradient,
			getImageData: (_x, y, width, height) => ({
				data: new Uint8ClampedArray(width * height * 4).fill(y > 150 ? 255 : 0),
			}),
		},
		{ get: (target, name) => target[name] ?? (() => {}) },
	);
	return Object.assign(canvas, { getContext: () => context, isBalanced: () => depth === 0 });
}

const images = [];
globalThis.document = { createElement: createCanvas };
globalThis.Path2D = class {};
globalThis.Image = class {
	complete = true;
	naturalWidth = 1;
	set src(url) {
		images.push(url);
	}
};

const { Animation } = await import('../../public/js/home-animation/animation.js');
const { Particle, updateAll } = await import('../../public/js/home-animation/particle.js');
const { recolor } = await import('../../public/js/home-animation/drawing.js');

test("montre les trois jeux tour à tour, aussi longtemps que l'original", () => {
	const animation = new Animation();
	const canvas = createCanvas();
	const starts = [];
	let scene = null;
	for (let time = 0; time < 700; time += 1) {
		if (animation.scene !== scene) {
			scene = animation.scene;
			starts.push([scene.constructor.name, time]);
		}
		animation.draw(canvas.getContext('2d'));
		animation.update();
	}
	assert.deepEqual(starts, [
		['Magmax', 0],
		['Expanz', 100],
		['Miniwar', 196],
		['Magmax', 311],
		['Expanz', 411],
		['Miniwar', 507],
		['Magmax', 622],
	]);
	assert.ok(canvas.isBalanced());
});

test("n'utilise que des images qui existent", () => {
	assert.equal(images.length, 2);
	images.forEach(url => assert.ok(existsSync(fileURLToPath(url)), url));
});

test('les particules rebondissent au sol, puis disparaissent', () => {
	let drops = [new Particle({ vz: -2, gravity: 0.2, life: 60 })];
	const heights = [];
	while (drops.length > 0) {
		heights.push(drops[0].z);
		drops = updateAll(drops);
	}
	assert.equal(heights.length, 61);
	assert.ok(Math.min(...heights) < -5);
	assert.ok(Math.max(...heights) <= 0);
});

test("recolor garde l'opacité et limite les niveaux", () => {
	const drawing = [{ path: '', fill: [250, 10, 100, 0.5] }];
	const result = recolor(drawing, ([red, green, blue]) => [red + 100, green - 100, blue]);
	assert.deepEqual(result, [{ path: '', fill: [255, 0, 100, 0.5] }]);
	assert.deepEqual(drawing[0].fill, [250, 10, 100, 0.5], "le dessin d'origine ne change pas");
});

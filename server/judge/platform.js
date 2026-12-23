/**
 * Fait tourner les jeux sans navigateur. Le juge regarde ce que les programmes savent, jamais ce qu'ils montrent : rien
 * n'est dessiné. Un jeu dont les règles lisent les pixels d'une image ne peut pas être jugé.
 */
import { readFile } from 'node:fs/promises';
import { Library } from '../../public/js/stage/library.js';
import { platform } from '../../public/js/stage/platform.js';

const ANIMATIONS = new URL('../../public/animations/', import.meta.url);

class Matrix {
	constructor([a, b, c, d, e, f] = [1, 0, 0, 1, 0, 0]) {
		Object.assign(this, { a, b, c, d, e, f });
	}
}

class Path {
	addPath() {}
	moveTo() {}
	lineTo() {}
	quadraticCurveTo() {}
	closePath() {}
}

const gradient = { addColorStop() {} };

/** Contexte de canvas qui accepte tout, et dont les images sont vides. */
function createContext(canvas) {
	const state = { canvas };
	const answers = {
		getImageData: (x, y, width, height) => ({ width, height, data: new Uint8ClampedArray(width * height * 4) }),
		createLinearGradient: () => gradient,
		createRadialGradient: () => gradient,
		isPointInPath: () => false,
		measureText: () => ({ width: 0 }),
	};
	return new Proxy(state, { get: (target, name) => target[name] ?? answers[name] ?? (() => null) });
}

function createCanvas(width, height) {
	const canvas = { width, height, getContext: () => context };
	const context = createContext(canvas);
	return canvas;
}

Object.assign(globalThis, { DOMMatrix: globalThis.DOMMatrix ?? Matrix, Path2D: globalThis.Path2D ?? Path });
Object.assign(platform, {
	createCanvas,
	loadImage: async () => createCanvas(1, 1),
	loadJson: async url => JSON.parse(await readFile(new URL(url), 'utf8')),
	loadModule: url => import(url),
});

export function loadLibrary(name) {
	return Library.load(new URL(name, ANIMATIONS).href);
}

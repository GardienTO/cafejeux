import { DOMMatrix, Path2D, createCanvas, loadImage } from '@napi-rs/canvas';
import { readFile } from 'node:fs/promises';
import { Library } from '../../public/js/stage/library.js';
import { platform } from '../../public/js/stage/platform.js';
import { Stage } from '../../public/js/stage/stage.js';

/** Temps entre deux images de la plupart des fichiers d'origine. */
export const IMAGE = 1000 / 32;
export const TWENTIETHS = 20;

Object.assign(globalThis, { DOMMatrix, Path2D });
// Dans la page, js/legacy-client.js met son propre Reflect à la place de celui-ci : un jeu qui en aurait besoin
// s'arrêterait là. Node.js a besoin du vrai pour préparer Response à son premier usage.
void globalThis.Response;
globalThis.Reflect = function Reflect() {};
Object.assign(platform, {
	createCanvas,
	loadImage: async url => loadImage(await readFile(new URL(url))),
	loadJson: async url => JSON.parse(await readFile(new URL(url), 'utf8')),
	loadModule: url => import(url),
});

export const animations = new URL('../../public/animations/', import.meta.url);

export function loadLibrary(name) {
	return Library.load(new URL(name, animations).href);
}

export async function play(name, { width, height, variables = {}, host = {}, random }) {
	const errors = [];
	// Connus d'avance : le temps du disque ne compte pas.
	await loadLibrary('avatar');
	const stage = new Stage(await loadLibrary(name), {
		width,
		height,
		variables,
		random,
		host: { load: loadLibrary, report: error => errors.push(error), ...host },
	});
	stage.begin();

	return {
		stage,
		errors,

		async wait(images) {
			for (let image = 0; image < images; image++) {
				stage.advance(IMAGE);
				// Fichiers et requêtes du programme.
				await new Promise(resolve => setImmediate(resolve));
			}
		},

		async click(x, y) {
			stage.interrupt(() => stage.pointer.move(x * TWENTIETHS, y * TWENTIETHS));
			await this.wait(2);
			stage.interrupt(() => stage.pointer.press());
			await this.wait(2);
			stage.interrupt(() => stage.pointer.release());
			await this.wait(2);
		},

		colors(x, y, right, bottom) {
			const canvas = createCanvas(width, height);
			stage.render(canvas, [1, 0, 0]);
			const { data } = canvas.getContext('2d').getImageData(x, y, right - x, bottom - y);
			return new Set(new Uint32Array(data.buffer, data.byteOffset, data.length / 4)).size;
		},
	};
}

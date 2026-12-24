import { platform } from './platform.js';

const MAX_COUNT = 64;
/** En pixels, pour tous. */
const MAX_AREA = 6_000_000;
/** Combien de fois trop grand un canvas peut être. */
const MAX_WASTE = 2;

/**
 * Petits canvas réutilisés : un jeu peut en demander mille par seconde, et chaque nouveau coûte de la mémoire à la
 * carte graphique.
 */
export class Spares {
	#canvases = [];
	#area = 0;
	#settings;

	constructor(settings) {
		this.#settings = settings;
	}

	/** @return {HTMLCanvasElement} vide, et au moins de cette taille */
	take(width, height) {
		const area = width * height;
		const i = this.#canvases.findIndex(
			canvas => canvas.width >= width && canvas.height >= height && canvas.width * canvas.height <= area * MAX_WASTE,
		);
		if (i === -1) {
			const canvas = platform.createCanvas(width, height);
			canvas.getContext('2d', this.#settings);
			return canvas;
		}
		const [canvas] = this.#canvases.splice(i, 1);
		this.#area -= canvas.width * canvas.height;
		const context = canvas.getContext('2d');
		context.setTransform(1, 0, 0, 1, 0, 0);
		context.globalCompositeOperation = 'source-over';
		context.clearRect(0, 0, canvas.width, canvas.height);
		return canvas;
	}

	give(canvas) {
		this.#canvases.push(canvas);
		this.#area += canvas.width * canvas.height;
		while (this.#canvases.length > MAX_COUNT || this.#area > MAX_AREA) {
			const oldest = this.#canvases.shift();
			this.#area -= oldest.width * oldest.height;
		}
	}
}

export const forDrawing = new Spares({});
/** Relire les pixels depuis la carte graphique prendrait plus de temps que les changer. */
export const forReading = new Spares({ willReadFrequently: true });

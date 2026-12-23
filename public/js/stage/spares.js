import { platform } from './platform.js';

const MAX_COUNT = 12;
/** Combien de fois trop grand un canvas peut être. */
const MAX_WASTE = 2;

/**
 * Petits canvas réutilisés : un jeu peut en demander mille par seconde, et chaque nouveau coûte de la mémoire à la
 * carte graphique.
 */
class Spares {
	#canvases = [];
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
		const context = canvas.getContext('2d');
		context.setTransform(1, 0, 0, 1, 0, 0);
		context.globalCompositeOperation = 'source-over';
		context.clearRect(0, 0, canvas.width, canvas.height);
		return canvas;
	}

	give(canvas) {
		this.#canvases.push(canvas);
		if (this.#canvases.length > MAX_COUNT) {
			this.#canvases.shift();
		}
	}
}

export const forDrawing = new Spares({});
/** Relire les pixels depuis la carte graphique prendrait plus de temps que les changer. */
export const forReading = new Spares({ willReadFrequently: true });

/**
 * <home-animation> : l'animation de l'accueil. C'était un fichier Flash de Motion Twin, box_present.swf ; cette version
 * dessine les mêmes images sur un canvas.
 */
import { Animation } from './animation.js';
import { HEIGHT, SCALE, WIDTH } from './drawing.js';

/** L'original a 40 images par seconde. */
const IMAGE_MS = 25;
/** Le navigateur arrête l'animation d'une page cachée : ne pas chercher à rattraper. */
const MAX_LATE_MS = 100;

class HomeAnimation extends HTMLElement {
	#request = null;

	connectedCallback() {
		const canvas = this.querySelector('canvas');
		canvas.width = WIDTH * SCALE;
		canvas.height = HEIGHT * SCALE;
		const context = canvas.getContext('2d');
		if (!context) {
			return;
		}
		context.scale(SCALE, SCALE);

		const animation = new Animation();
		let last = performance.now();
		let late = 0;
		const loop = now => {
			late = Math.min(late + now - last, MAX_LATE_MS);
			last = now;
			if (late >= IMAGE_MS) {
				for (; late >= IMAGE_MS; late -= IMAGE_MS) {
					animation.update();
				}
				animation.draw(context);
			}
			this.#request = requestAnimationFrame(loop);
		};
		animation.draw(context);
		this.#request = requestAnimationFrame(loop);
	}

	disconnectedCallback() {
		cancelAnimationFrame(this.#request);
	}
}

customElements.define('home-animation', HomeAnimation);

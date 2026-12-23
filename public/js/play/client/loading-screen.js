import { loadLibrary } from '../../stage/host.js';
import { Screen } from '../../stage/screen.js';
import { Stage } from '../../stage/stage.js';

const SIZE = 300;
/**
 * La plupart des jeux se chargent aussitôt : l'écran reste assez longtemps pour être lu, le temps de deux gouttes de
 * café.
 */
const SHORTEST_MS = 1200;

/** Ce que montrait le chargeur d'origine avant la partie : sa machine à café. */
export class LoadingScreen {
	#screen = null;
	#isClosed = false;

	/** @return {Promise<void>} quand le jeu peut prendre sa place */
	async open(element) {
		// Le haut du dessin, en attendant qu'il arrive.
		element.style.background = '#f1e0d4';
		try {
			const library = await loadLibrary('loading');
			if (this.#isClosed) {
				return;
			}
			const stage = new Stage(library, { width: SIZE, height: SIZE });
			this.#screen = new Screen(stage, element);
			stage.begin();
		} catch (error) {
			// Le jeu n'en a pas besoin.
			console.error(error);
			return;
		}
		await new Promise(resolve => setTimeout(resolve, SHORTEST_MS));
	}

	close() {
		this.#isClosed = true;
		this.#screen?.close();
	}
}

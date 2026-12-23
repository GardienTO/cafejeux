import { host, loadLibrary } from './host.js';
import { Screen } from './screen.js';
import { Stage } from './stage.js';

/**
 * <stage-player animation="viewer" variables="gfx=1,2" name="avatar"> : une animation d'origine. `variables` est une
 * chaîne de requête, et `name` l'id sous lequel les scripts trouvent l'élément. Le style donne la taille.
 */
class StagePlayer extends HTMLElement {
	#stage = null;
	#screen = null;

	async connectedCallback() {
		if (this.hasAttribute('name')) {
			this.id = this.getAttribute('name');
		}
		const library = await loadLibrary(this.getAttribute('animation'));
		if (!this.isConnected || this.#screen !== null) {
			return;
		}
		// L'élément peut être caché : sa vraie taille est alors nulle.
		const { width, height } = getComputedStyle(this);
		this.#stage = new Stage(library, {
			width: parseFloat(width),
			height: parseFloat(height),
			variables: Object.fromEntries(new URLSearchParams(this.getAttribute('variables') ?? '')),
			host,
		});
		this.#screen = new Screen(this.#stage, this);
		this.#stage.begin();
	}

	disconnectedCallback() {
		this.#screen?.close();
		this.#screen = null;
		this.#stage = null;
	}

	call(name, ...values) {
		return this.#stage?.call(name, ...values);
	}
}

customElements.define('stage-player', StagePlayer);

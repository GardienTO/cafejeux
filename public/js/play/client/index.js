import { host, loadLibrary } from '../../stage/host.js';
import { Screen } from '../../stage/screen.js';
import { GameClient } from './game-client.js';
import { LoadingScreen } from './loading-screen.js';

/**
 * <game-client> : un jeu d'origine, vu par un joueur, réglé par createClient(). Le jeu commence une fois dans la page,
 * et s'arrête pour de bon quand il la quitte.
 */
class GameElement extends HTMLElement {
	settings = null;
	#client = null;
	#screen = null;
	#loading = new LoadingScreen();

	async connectedCallback() {
		// L'écran de chargement est au-dessus du jeu, qui peut attendre l'adversaire avant de commencer.
		const [place, cover] = [1, 2].map(() => document.createElement('div'));
		[place, cover].forEach(({ style }) => Object.assign(style, { gridArea: '1 / 1' }));
		Object.assign(this.style, { display: 'grid', gridTemplate: '100% / 100%' });
		this.replaceChildren(place, cover);
		const [files] = await Promise.all([loadFiles(this.settings.file), this.#loading.open(cover)]);
		if (!this.isConnected || this.#client !== null) {
			return;
		}
		const started = () => {
			this.#loading.close();
			cover.remove();
		};
		this.#client = new GameClient(this.settings, files, { host: { store: host.store, started } });
		this.#screen = new Screen(this.#client.stage, place);
	}

	disconnectedCallback() {
		this.#loading.close();
		this.#screen?.close();
	}

	get isStarted() {
		return this.#client !== null && this.#client.isStarted;
	}

	receive(isMine, data) {
		this.#client.receive(isMine, data);
	}

	passTurn(turn) {
		this.#client.passTurn(turn);
	}

	stop(winner, isLate) {
		this.#client.stop(winner, isLate);
	}
}

customElements.define('game-client', GameElement);

/**
 * @param {string} file nom du fichier d'origine d'un jeu
 * @return {Promise<object>}
 */
export async function loadFiles(file) {
	const [game, endScreen] = await Promise.all([loadLibrary(`games/${file}`), loadLibrary('end-screen')]);
	return { game, endScreen };
}

/** @param {object} settings ceux de GameClient, et `file`, le nom du fichier d'origine */
export function createClient(settings) {
	return Object.assign(document.createElement('game-client'), { settings });
}

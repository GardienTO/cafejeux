import { GameApi } from '../../public/js/play/client/api.js';

const ANIMATION_IMAGES = 60;
const MOVES_TO_WIN = 5;
const SCREENS = { 1: 'won', 2: 'lost', 3: 'draw', 4: 'watched' };

/**
 * Client d'un jeu minuscule : un joueur écrit des nombres, chacun avec une animation, et celui qui écrit le cinquième
 * gagne. Prend la place de GameClient, avec les mêmes fonctions pour les jeux.
 */
export class FakeClient {
	names = ['Alice', 'Bob'];
	moves = [];
	/** Messages reçus avant la fin de l'animation précédente : ils casseraient un vrai jeu. */
	collisions = 0;
	init = undefined;
	screen = null;
	text = null;
	isStarted = false;

	#bridge;
	#player;
	#isFirst = false;
	#animation = 0;
	#end = null;

	constructor({ bridge, player, game = 5 }) {
		this.#bridge = bridge;
		this.#player = player;
		this.api = new GameApi(this, { bridge, game, player, options: [] });
	}

	receive(...message) {
		this.api.receive(...message);
	}

	passTurn(turn) {
		this.api.passTurn(turn);
	}

	stop(...reason) {
		this.api.stop(...reason);
	}

	tell(method, ...values) {
		this[method]?.(...values);
	}

	showEnd(screen, text) {
		this.screen = SCREENS[screen];
		this.text = text;
	}

	image() {
		if (!this.isStarted && this.#bridge.isReady(this.#player)) {
			this.isStarted = true;
			this.api.lockMessages(false);
			this.api.start(['Init', 0, Math.random(), 1234]);
		}
		this.api.update();
		if (this.#animation > 0 && --this.#animation === 0) {
			if (this.moves.length === MOVES_TO_WIN) {
				this.api.victory(this.#isMine(this.moves.at(-1)[0]));
			}
			this.api.lockMessages(false);
		}
		if (this.#end !== null && --this.#end === 0) {
			this.api.gameOver();
		}
	}

	get canPlay() {
		return this.#animation === 0 && this.api.hasControl() && this.api.isMyTurn() === true;
	}

	play(number) {
		this.api.sendMessage(['Write', 1, number]);
	}

	playLast(number) {
		this.api.endTurn(['Write', 1, number]);
	}

	onMessage(isMine, data) {
		if (data[1] === 0) {
			this.init = data;
			this.#isFirst = isMine;
			return;
		}
		this.collisions += this.#animation > 0 ? 1 : 0;
		this.moves.push([isMine === this.#isFirst ? 1 : 2, data[2]]);
		this.#animation = ANIMATION_IMAGES;
		this.api.lockMessages(true);
	}

	onVictory() {
		this.#end = ANIMATION_IMAGES;
	}

	#isMine(player) {
		return (player === 1) === this.#isFirst;
	}
}

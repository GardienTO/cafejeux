import { NODE } from '../../stage/faces.js';
import { Stage } from '../../stage/stage.js';
import { BOUM, MAGMAX } from '../games.js';
import { GameApi } from './api.js';
import { EndScreen } from './end-screen.js';
import { installHaxe } from './haxe.js';
import { NAMES } from './names.js';

/**
 * Les jeux remplissent un carré. Les fichiers d'origine sont un peu plus hauts, mais la page ne montrait pas le bas.
 */
const SIZE = 300;

/** Le prototype est plus ancien que les autres. */
const METHODS = {
	initialize: ';6aj0(',
	main: '0D 6',
	onMessage: '+oD9l',
	onTurnDone: '4fHu{',
	onVictory: '8Z[e,(',
};
const BOUM_METHODS = { ...METHODS, onMessage: '1nTw,(' };

/** Crumble : haut, bas, gauche et droite. */
const DIRECTIONS = { type: '[sx1E', values: ['{J(', '}]AL', '*H*T', '=im[K'] };
/** Magmax : les cartes des options sont interdites. */
const HAS_NO_BONUS = ')=R;3';

/**
 * Un jeu d'origine, vu par un joueur. Fait ce que faisait le chargeur d'origine : lance le jeu, lui donne le temps et
 * montre l'écran de fin. Ne connaît pas la page : voir index.js.
 */
export class GameClient {
	stage;
	names;
	#settings;
	#methods;
	#api;
	#timer;
	#clip;
	#game = null;
	#isStarted = false;
	#end = null;

	/**
	 * @param {object} settings
	 * @param {number} settings.game voir games.js
	 * @param {number} settings.player 1, 2, ou 3 pour un spectateur
	 * @param {string[]} settings.names
	 * @param {boolean[]} settings.options options activées du jeu
	 * @param {object} [stage] options de la scène : voir Stage. La méthode `started` de son hôte est appelée au début du
	 *   jeu
	 */
	constructor(settings, files, stage = {}) {
		this.#settings = settings;
		this.names = settings.names;
		this.#methods = settings.game === BOUM ? BOUM_METHODS : METHODS;
		this.#api = new GameApi(this, settings);
		const stopped = () => settings.bridge.fail(settings.player);
		this.stage = new Stage(files.endScreen, { width: SIZE, height: SIZE, ...stage, host: { ...stage.host, stopped } });
		this.#timer = installHaxe(this.stage);

		const { root, language } = this.stage;
		// Le jeu doit être le clip le plus récent : à chaque image, il joue avant ce qui est dessous.
		this.stage.begin();
		this.#clip = root.face.createEmptyMovieClip('GameClip', 0)[NODE];
		root.face.onEnterFrame = () => this.#playImage();
		// Lu par Magmax, qui se passe de certains effets dans les anciennes versions de Flash.
		root.face.$version = 'WIN 10,0,0,0';
		language.globals[NAMES.api] = this.#api;
		this.stage.interrupt(() => this.#clip.replaceWith(files.game, files.game.frames));
	}

	get isStarted() {
		return this.#game !== null;
	}

	// Ce que regarde le juge des parties en ligne : voir server/judge/

	get program() {
		return this.#game;
	}

	get classes() {
		return this.#clip.face;
	}

	/** Le jeu sait tout, et attend un joueur. */
	get isIdle() {
		return this.isStarted && this.#api.isIdle;
	}

	get canPlay() {
		return this.isIdle && this.#api.isMyTurn() === true;
	}

	/** Null pour un match nul, undefined avant la fin. */
	get result() {
		return this.#api.result;
	}

	receive(isMine, data) {
		this.#api.receive(isMine, data);
	}

	passTurn(turn) {
		this.#api.passTurn(turn);
	}

	stop(winner, isLate) {
		this.stage.interrupt(() => this.#api.stop(winner, isLate));
	}

	/** @param {keyof METHODS} method */
	tell(method, ...values) {
		return this.stage.language.call(this.#game, this.#methods[method], ...values);
	}

	random() {
		return this.stage.random();
	}

	get directions() {
		const type = this.#clip.face[DIRECTIONS.type];
		return DIRECTIONS.values.map(name => type[name]);
	}

	showEnd(screen, text) {
		const clip = this.stage.root.face.createEmptyMovieClip('GameOverClip', 1)[NODE];
		this.#end = new EndScreen(clip, this.#clip, screen, text);
		this.stage.root.remove(this.#clip);
	}

	#playImage() {
		if (this.#end !== null) {
			this.#end.update();
			return;
		}
		if (!this.#isStarted && this.#settings.bridge.isReady(this.#settings.player)) {
			this.#isStarted = true;
			this.#start();
		}
		if (this.#game !== null) {
			this.#api.update();
			this.#timer.update();
		}
		// La partie vient peut-être de finir.
		if (this.#game !== null && this.#end === null) {
			this.tell('main');
		}
	}

	#start() {
		const { game, player } = this.#settings;
		const { language, root } = this.stage;
		const { face } = this.#clip;
		// haXe le remplit au début d'un fichier. Le dernier prototype a été fait sans haXe.
		face[NAMES.player] ??= {};
		face[NAMES.player][NAMES.lib] = { _global: language.globals, _root: root.face };
		if (game === MAGMAX) {
			face[NAMES.game][HAS_NO_BONUS] = false;
		}
		this.#game = language.create(face[NAMES.game], face);
		// Boum y demande à son joueur de choisir une carte : l'autre ne doit pas voir la question.
		this.#api.start(player === 1 ? this.tell('initialize') : null);
		this.stage.host.started?.();
	}
}

import { randomInt } from 'node:crypto';
import { Bridge, SPECTATOR, createStart } from '../../public/js/play/bridge.js';
import { GameClient } from '../../public/js/play/client/game-client.js';
import { loadLibrary } from './platform.js';
import { ENDS, GOES_ON } from './rules/answers.js';
import { FILES, RULES } from './rules/index.js';

const SEATS = [1, 2];
const IMAGE_MS = 1000 / 32;
/**
 * Les programmes finissent leurs effets juste après avoir accepté les messages, et peuvent alors en envoyer un
 * d'eux-mêmes.
 */
const QUIET_IMAGES = 12;
/** Plus longue animation, vue des jeux : deux minutes. */
const MAX_IMAGES = 2 * 60 * 32;
/** Durée d'un calcul, en millisecondes : un coup honnête en prend moins de 100. */
const MAX_RUN = 1500;

/** Le joueur a envoyé ce que son jeu ne l'aurait pas laissé faire. */
export class IllegalMoveError extends Error {}

/** Le juge ne peut pas suivre cette partie : il n'en dit rien. */
class LostError extends Error {}

/**
 * Partie rejouée avec le programme d'origine, une fois vue par chaque joueur. Ce qu'un joueur envoie est comparé à ce
 * que son programme permet à cet instant, puis les deux programmes le reçoivent, comme dans les navigateurs.
 */
export class Match {
	/** Place du gagnant, null pour un match nul, undefined avant la fin. */
	winner = undefined;
	#start;
	#rules;
	#clients;
	#isStarted = false;
	#isFrozen = false;
	/** Ce que chaque programme a envoyé de lui-même, et que son joueur doit envoyer aussi : `{ data, isTurnDone }` */
	#automatic = { 1: [], 2: [] };
	/** Envoyé hors de son tour, et pas encore vu par l'adversaire. */
	#waiting = { 1: [], 2: [] };
	#bridge;

	/**
	 * @param {object} settings
	 * @param {boolean[]} settings.options
	 * @param {{ data: unknown[], seeds: number[]|null }} settings.start
	 */
	static async open(settings) {
		return new Match(settings, await loadFiles(settings.game));
	}

	/** Passer par open(). */
	constructor({ game, options, start }, files) {
		this.#start = start;
		this.#rules = RULES[game];
		this.#clients = Object.fromEntries(
			SEATS.map(player => [player, createClient({ bridge: this.#createLink(), game, player, options }, files)]),
		);
		const both = {
			receive: (isSecond, data) => SEATS.forEach(seat => this.#clients[seat].receive(isSecond === (seat === 2), data)),
			passTurn: turn => SEATS.forEach(seat => this.#clients[seat].passTurn(turn)),
		};
		this.#bridge = new Bridge({ client: () => both, showTurn() {} }, { seat: SPECTATOR });
	}

	/** play() a échoué en chemin : cette partie n'est plus utilisable. */
	isBroken = false;

	/**
	 * @param {1|2} seat
	 * @param {unknown[][]} items
	 * @throws {IllegalMoveError|LostError}
	 */
	play(seat, items) {
		/** Le tour ne passe qu'avec le coup qui vient juste après. */
		let passing = [];
		for (const item of items) {
			if (this.winner !== undefined) {
				// Les programmes laissent encore cliquer leurs joueurs un moment.
				break;
			}
			const [type, ...fields] = item;
			if (type === 'set') {
				passing = [item];
				continue;
			}
			if (type === 'init') {
				this.#begin(seat, fields);
			} else if (!this.#isStarted) {
				throw new IllegalMoveError("La partie n'a pas commencé");
			} else if (type === 'data') {
				this.#check(seat, fields[0], passing.length > 0);
			}
			this.isBroken = true;
			[...passing, item].forEach(one => this.#bridge.receive(one, seat));
			passing = [];
			this.#follow(seat, item);
			this.#playAnimations();
		}
		this.isBroken = false;
	}

	#follow(seat, [type, data, isTurnDone]) {
		if (type === 'data' && isTurnDone) {
			this.#waiting = { 1: [], 2: [] };
		} else if (type === 'data' && seat !== this.#bridge.turn) {
			this.#waiting[seat].push(data);
		} else if (type === 'echo') {
			this.#waiting[3 - seat].shift();
		}
	}

	#begin(seat, [data, seeds]) {
		if (seat !== 1 || this.#isStarted || !isSame({ data, seeds }, this.#start)) {
			throw new IllegalMoveError('Les joueurs ne choisissent pas le début de la partie');
		}
		this.#isStarted = true;
	}

	#check(seat, data, isTurnDone) {
		const [expected] = this.#automatic[seat];
		if (expected !== undefined) {
			if (!isSame(expected, { data, isTurnDone })) {
				throw new IllegalMoveError(`${JSON.stringify(data)} au lieu de ${JSON.stringify(expected)}`);
			}
			this.#automatic[seat].shift();
			return;
		}
		const client = this.#clients[seat];
		const rule = data === null ? undefined : this.#rules[data[1]];
		const context = { classes: client.classes, waiting: this.#waiting[seat] };
		const answer =
			rule !== undefined &&
			(client.canPlay || rule.isAlwaysAsked === true) &&
			client.stage.interrupt(() => rule(client.program, data.slice(2), context));
		if (answer !== (isTurnDone ? ENDS : GOES_ON)) {
			throw new IllegalMoveError(`${JSON.stringify(data)} (${isTurnDone}): ${answer}`);
		}
	}

	#playAnimations() {
		for (let image = 0, quiet = 0; quiet < QUIET_IMAGES && !this.#readResult(); image++) {
			SEATS.forEach(seat => this.#clients[seat].stage.advance(IMAGE_MS));
			quiet = SEATS.every(seat => this.#clients[seat].isIdle) ? quiet + 1 : 0;
			// Le coup était permis : c'est une erreur du programme, ou cet ordinateur est trop lent.
			if (this.#isFrozen || image > MAX_IMAGES) {
				throw new LostError("La partie n'avance plus");
			}
		}
	}

	/** @return {boolean} la partie est finie */
	#readResult() {
		const [first, second] = SEATS.map(seat => this.#clients[seat].result);
		if (first === undefined || second === undefined) {
			return false;
		}
		if (first === null ? second !== null : second !== !first) {
			throw new LostError('Les joueurs ne voient pas la même fin');
		}
		this.winner = first === null ? null : first ? 1 : 2;
		return true;
	}

	#createLink() {
		const match = this;
		return {
			isReady: () => match.#isStarted,
			start: () => match.#start.data,
			get seeds() {
				return match.#start.seeds;
			},
			send: (player, data, isTurnDone) => match.#automatic[player].push({ data, isTurnDone }),
			fail() {
				match.#isFrozen = true;
			},
		};
	}
}

/**
 * Tire le début d'une partie avec son propre programme : les joueurs ne doivent pas le choisir.
 *
 * @return {Promise<{ data: unknown[], seeds: number[]|null }>}
 */
export async function drawStart({ game, options }) {
	let start = null;
	const bridge = {
		isReady: () => true,
		start(_, player, data) {
			start = createStart(game, data, random);
			return null;
		},
	};
	const client = createClient({ bridge, game, player: 1, options }, await loadFiles(game), random);
	client.stage.advance(IMAGE_MS);
	return start ?? Promise.reject(new LostError('La partie ne commence pas'));
}

/** Ce qui a déjà été tiré n'aide pas à deviner la suite. */
function random() {
	return randomInt(2 ** 32) / 2 ** 32;
}

async function loadFiles(game) {
	return { game: await loadLibrary(`games/${FILES[game]}`), endScreen: await loadLibrary('end-screen') };
}

function createClient({ bridge, ...settings }, files, random) {
	const nothing = Object.fromEntries(
		['send', 'win', 'end', 'fail', 'showColors', 'showInfos', 'addMessage'].map(name => [name, () => {}]),
	);
	Object.setPrototypeOf(bridge, nothing);
	return new GameClient({ bridge, names: ['', ''], ...settings }, files, {
		// Les programmes de 2008 ont de petites erreurs. Un vrai problème se voit ailleurs : la partie n'avance plus.
		host: { report() {} },
		random,
		maxRun: MAX_RUN,
	});
}

function isSame(one, other) {
	return JSON.stringify(one) === JSON.stringify(other);
}

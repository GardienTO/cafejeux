import * as games from '../games.js';
import { choose as amonite } from './amonite.js';
import { choose as crumble } from './crumble.js';
import { choose as expanz } from './expanz.js';
import { choose as ferme } from './ferme.js';
import { choose as hordes } from './hordes.js';
import { choose as magmax } from './magmax.js';
import { choose as marbil } from './marbil.js';
import { choose as miniwar } from './miniwar.js';
import { choose as quat } from './quat.js';
import { choose as trifus } from './trifus.js';

const ROBOTS = {
	[games.EXPANZ]: expanz,
	[games.AMONITE]: amonite,
	[games.CRUMBLE]: crumble,
	[games.MAGMAX]: magmax,
	[games.QUAT]: quat,
	[games.MINIWAR]: miniwar,
	[games.MARBIL]: marbil,
	[games.FERME]: ferme,
	[games.TRIFUS]: trifus,
	[games.HORDES]: hordes,
};

/** En millisecondes : l'adversaire doit voir le coup précédent. */
const [SHORTEST, LONGEST] = [700, 1600];
/** Temps de calcul par image de la page. */
const MAX_WORK = 8;

/** Joue à la place d'un joueur : regarde ce que sait son client, et envoie ses coups. */
export class Robot {
	#choose;
	#client;
	#bridge;
	#player;
	#random;
	/** Suite d'un choix qui prend plusieurs coups. */
	#moves = [];
	/** Calcul en cours, quand il est long. */
	#search = null;
	#level;
	#thinking;

	/**
	 * @param {object} settings
	 * @param {number} settings.level voir choices.js
	 * @param {function(): number} [settings.random]
	 */
	constructor({ game, player, client, bridge, level, random = Math.random }) {
		this.#choose = ROBOTS[game];
		this.#client = client;
		this.#bridge = bridge;
		this.#player = player;
		this.#level = level;
		this.#random = random;
		this.#think();
	}

	tick(elapsed) {
		if (this.#bridge.turn !== this.#player) {
			// Certains coups finissent le tour d'eux-mêmes.
			this.#moves = [];
			this.#search = null;
		}
		if (!this.#client.canPlay) {
			return;
		}
		this.#thinking -= elapsed;
		if (this.#thinking <= 0 && (this.#moves.length > 0 || this.#findMoves())) {
			this.#play();
			this.#think();
		}
	}

	#think() {
		this.#thinking = SHORTEST + this.#random() * (LONGEST - SHORTEST);
	}

	/** @return {boolean} false pendant un long calcul, coupé en morceaux : la page ne doit pas se figer */
	#findMoves() {
		const { program, classes, stage } = this.#client;
		const end = performance.now() + MAX_WORK;
		return stage.interrupt(() => {
			const found = this.#search ?? this.#choose(program, { classes, level: this.#level, random: this.#random });
			if (typeof found.next !== 'function') {
				this.#moves = [found].flat();
				return true;
			}
			this.#search = found;
			while (performance.now() < end) {
				const { done, value } = found.next();
				if (done) {
					this.#moves = value;
					this.#search = null;
					return true;
				}
			}
			return false;
		});
	}

	#play() {
		// Le programme finit parfois lui-même ce que le robot a commencé.
		if (this.#moves.length === 0) {
			return;
		}
		const { data, isTurnDone } = this.#moves.shift();
		// Des données simples comme celles des programmes : voir GameApi.
		this.#bridge.send(this.#player, JSON.parse(JSON.stringify(data)), isTurnDone);
	}
}

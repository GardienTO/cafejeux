import { endTurn, pickBest } from './choices.js';

const BOARD = '=HU11';
const ROWS = '9oK';
const FIND_ENTRY = ';_4,,';
const OWNER = '=X54';
const OWNERS = ']iWA=(';
const MINE = '0 ybJ';
const THEIRS = '{GisG';
const TO_WIN = 4;

/**
 * Le robot ne voit parfois pas ce que l'adversaire peut faire ensuite. `threats` est le nombre de menaces qu'il
 * enchaîne : l'adversaire doit répondre à chacune, jusqu'à ce qu'il y en ait deux.
 */
const LEVELS = [
	{ mistakes: 0.45, threats: 0 },
	{ mistakes: 0.08, threats: 0 },
	{ mistakes: 0, threats: 3 },
];

/** Assez grand pour toutes les parties : une pièce en touche toujours une autre. */
const SIZE = 4096;
const keyOf = (x, y) => (x + SIZE / 2) * SIZE + y + SIZE / 2;
const LINES = [1, SIZE];

class Board {
	#places = new Map();

	constructor(pieces) {
		pieces.forEach(({ x, y, owner }) => this.#places.set(keyOf(x, y), owner));
	}

	/** Où une pièce peut s'arrêter : elle vient de l'extérieur, tout droit, jusqu'à en rencontrer une autre. */
	listEntries() {
		const ends = new Map();
		for (const key of this.#places.keys()) {
			const [x, y] = [Math.floor(key / SIZE), key % SIZE];
			for (const [line, place] of [
				[x, y],
				[SIZE + y, x],
			]) {
				const end = ends.get(line);
				if (end === undefined) {
					ends.set(line, [place, place]);
				} else {
					end[0] = Math.min(end[0], place);
					end[1] = Math.max(end[1], place);
				}
			}
		}
		const entries = new Set();
		for (const [line, [first, last]] of ends) {
			if (line < SIZE) {
				entries.add(line * SIZE + first - 1).add(line * SIZE + last + 1);
			} else {
				entries.add((first - 1) * SIZE + line - SIZE).add((last + 1) * SIZE + line - SIZE);
			}
		}
		return [...entries];
	}

	/** Longueur de la ligne qu'une pièce ferait ici. */
	measure(key, owner) {
		let longest = 0;
		for (const step of LINES) {
			let length = 1;
			for (let next = key + step; this.#places.get(next) === owner; next += step) {
				length++;
			}
			for (let next = key - step; this.#places.get(next) === owner; next -= step) {
				length++;
			}
			longest = Math.max(longest, length);
		}
		return longest;
	}

	canWin(owner) {
		return this.listEntries().some(entry => this.measure(entry, owner) >= TO_WIN);
	}

	/** Regarde le jeu avec une pièce de plus. */
	with(key, owner, look) {
		this.#places.set(key, owner);
		const seen = look();
		this.#places.delete(key);
		return seen;
	}

	/** Le joueur gagne en menaçant à chaque coup, quoi que fasse l'autre. */
	canForce(owner, other, threats) {
		return (
			threats > 0 && this.listEntries().some(entry => this.with(entry, owner, () => this.isForced(owner, other, threats)))
		);
	}

	/** Le même, quand c'est à l'autre de jouer. */
	isForced(owner, other, threats) {
		return (
			this.canWin(owner) &&
			!this.canWin(other) &&
			this.listEntries().every(entry =>
				this.with(entry, other, () => this.canWin(owner) || this.canForce(owner, other, threats - 1)),
			)
		);
	}
}

export function* choose(game, { classes, level, random }) {
	const { mistakes, threats } = LEVELS[level];
	const { [MINE]: mine, [THEIRS]: theirs } = classes[OWNERS];
	const pieces = Object.entries(game[BOARD][ROWS]).flatMap(([x, row]) =>
		Object.entries(row ?? {}).flatMap(([y, piece]) => (piece ? [{ x: Number(x), y: Number(y), owner: piece[OWNER] }] : [])),
	);
	const board = new Board(pieces);
	const isCareful = random() >= mistakes;
	const rate = entry => {
		const own = board.measure(entry, mine);
		if (own >= TO_WIN) {
			return 1000;
		}
		const score = own ** 2 + board.measure(entry, theirs) ** 2 * 0.8;
		return board.with(entry, mine, () => {
			if (isCareful && board.canWin(theirs)) {
				return score - 500;
			}
			if (threats > 0 && board.isForced(mine, theirs, threats)) {
				return score + 400;
			}
			return score + (board.canWin(mine) ? 20 : 0) - (board.canForce(theirs, mine, threats) ? 200 : 0);
		});
	};
	const scores = new Map();
	for (const entry of board.listEntries()) {
		scores.set(entry, rate(entry));
		yield;
	}
	const best = pickBest([...scores.keys()], one => scores.get(one), random);
	// Le programme donne sa propre direction à une place atteinte par deux côtés.
	const entry = game[BOARD][FIND_ENTRY](Math.floor(best / SIZE) - SIZE / 2, (best % SIZE) - SIZE / 2);
	return [endTurn(1, entry['(('], entry[')('], entry['{2'], entry['}2'])];
}

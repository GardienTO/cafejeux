import { PLACES, endTurn, goOn, pick, pickBest, sum } from './choices.js';

const CARDS = ',X2))';
const ID = '*B';
const IS_MINE = '(-1u';
/** Énumération haXe : son nom, son numéro et ses champs. */
const KIND = ';8,PR';
/** Le personnage choisi ne peut pas utiliser la carte. */
const IS_USELESS = '9Egfb';
const FIND_CHARACTERS = '+CD21';
const CHOOSE = '+P3J8(';
const FIND_CARDS = ';ygEL(';
const FIND_TARGET = ']L4qa';
const FIND_EXITS = '9{-z';
const FIND_FIRST = ' U- a';
const IS_LAVA = '}c1]J(';
const FIND_MINE = '*y;0a';
const CONSTANTS = '*r';
const NEW_CARDS = ']{6xG(';
const MAX_CARDS = ',rbG3';

const [COLUMN, ROW] = ['5R', '6R'];
const DIRECTION = '6g,A';
const HAS_SHIELD = '2{49;';
/** Ce qu'il y a sur une place : un rocher ou un personnage. */
const TYPE = '6MQB';
const CHARACTER = 1;

/** Droite, bas, gauche et haut. */
const WAYS = [
	[1, 0],
	[0, 1],
	[-1, 0],
	[0, -1],
];
const [MISSILE, LASER, SHIELD, STEP, SLIDE, ALL_STEP, ROCK, GLASSES, MINE, RAY] = [4, 5, 6, 11, 12, 13, 14, 15, 16, 17];
/** Cartes dont la direction est connue : pour un personnage, puis pour tous. */
const STEPS = { 1: 0, 3: 1, 0: 2, 2: 3 };
const ALL_STEPS = { 8: 0, 10: 1, 7: 2, 9: 3 };

/** Coups au hasard. Le meilleur robot se tourne vers ses cibles avant de tirer, et reste à l'abri. */
const LEVELS = [
	{ mistakes: 0.4, isTactical: false },
	{ mistakes: 0.05, isTactical: false },
	{ mistakes: 0, isTactical: true },
];

const KILL = 10;
/** Pouvoir tirer juste après vaut presque autant que tirer. */
const [READY, EXPOSED] = [7, 1];
const NEAR_LAVA = 1.2;
/** En dessous, le robot garde sa carte, sauf si sa main est pleine. */
const [ENOUGH, NOT_DANGEROUS] = [0.4, -2];
/** Le meilleur robot garde ses armes pour une vraie cible, et joue les cartes qui prendraient la place des nouvelles. */
const WEAPON_COST = 2;
const WEAPONS = [MISSILE, LASER, RAY, ROCK];
const USELESS_CARD = -1.5;

class Battle {
	#game;
	#own;
	#enemies;
	#kinds;
	#isTactical;

	/** @param {Array<number>} kinds cartes du robot */
	constructor(game, kinds, isTactical) {
		this.#game = game;
		this.#kinds = kinds;
		this.#isTactical = isTactical;
		this.#own = [...game[FIND_CHARACTERS](true)];
		this.#enemies = [...game[FIND_CHARACTERS](false)];
	}

	get own() {
		return this.#own;
	}

	#rateKill(character) {
		return this.#enemies.includes(character) ? KILL : -KILL;
	}

	#rateHit(target) {
		if (target?.[TYPE] !== CHARACTER) {
			return 0;
		}
		return target[HAS_SHIELD] ? 0.5 : this.#rateKill(target);
	}

	#findFirst(character, way) {
		return this.#game[FIND_FIRST](character[COLUMN], character[ROW], way);
	}

	/** Les personnages poussés avancent aussi d'une place. Ceux qui arrivent au bord tombent dans la lave. */
	#rateStep(characters, way) {
		const [dx, dy] = WAYS[way];
		const moved = new Set(
			characters.flatMap(one => {
				const pushed = one[FIND_TARGET](way) ?? null;
				return pushed === null ? [] : [one, ...pushed];
			}),
		);
		return sum([...moved], one => {
			const [x, y] = [one[COLUMN] + dx, one[ROW] + dy];
			if (this.#game[IS_LAVA](x, y)) {
				return this.#rateKill(one);
			}
			const mine = this.#game[FIND_MINE](x, y) ?? null;
			if (mine !== null && mine._visible) {
				return this.#rateKill(one);
			}
			if (!this.#isTactical || !this.#own.includes(one)) {
				return this.#ratePlace(one, x, y);
			}
			// Un personnage se tourne du côté où il va, pas ceux qu'il pousse.
			const direction = characters.includes(one) ? way : one[DIRECTION];
			return this.#rateSight(one, x, y, direction) - this.#rateSight(one, one[COLUMN], one[ROW], one[DIRECTION]);
		});
	}

	/** Le robot aime avoir un adversaire en face, et être loin de la lave. */
	#ratePlace(character, x, y) {
		if (!this.#own.includes(character)) {
			return 0;
		}
		const isNearLava = WAYS.some(([dx, dy]) => this.#game[IS_LAVA](x + dx, y + dy));
		const [dx, dy] = WAYS[character[DIRECTION]];
		const isAimed = this.#enemies.some(one =>
			dx === 0 ? one[COLUMN] === x && (one[ROW] - y) * dy > 0 : one[ROW] === y && (one[COLUMN] - x) * dx > 0,
		);
		return (isAimed ? 1.5 : 0.5) - (isNearLava ? 1.2 : 0);
	}

	/** Ce que le robot peut toucher de cette place, et ce qu'il y risque. */
	#rateSight(character, x, y, direction) {
		const isNearLava = WAYS.some(([dx, dy]) => this.#game[IS_LAVA](x + dx, y + dy));
		return (
			sum([...WAYS.keys()], way => {
				const target = this.#game[FIND_FIRST](x, y, way);
				if (!this.#enemies.includes(target)) {
					return 0;
				}
				const isReady =
					this.#kinds.includes(LASER) || (way === direction && this.#kinds.some(one => one === MISSILE || one === RAY));
				return (isReady && !target[HAS_SHIELD] ? READY : 0) - (character[HAS_SHIELD] ? 0 : EXPOSED);
			}) - (isNearLava ? NEAR_LAVA : 0)
		);
	}

	#rateSlide(character, way) {
		// Rien n'arrête un personnage vers la lave.
		const [dx, dy] = WAYS[way];
		let [x, y] = [character[COLUMN] + dx, character[ROW] + dy];
		while (!this.#game[IS_LAVA](x, y)) {
			if ((this.#game[PLACES][x]?.[y] ?? null) !== null) {
				return this.#game[PLACES][x][y][TYPE] === CHARACTER ? 0 : 0.6;
			}
			[x, y] = [x + dx, y + dy];
		}
		return -KILL;
	}

	#rateRay(character) {
		const [dx, dy] = WAYS[character[DIRECTION]];
		let score = 0;
		let [x, y] = [character[COLUMN] + dx, character[ROW] + dy];
		for (; !this.#game[IS_LAVA](x, y); x += dx, y += dy) {
			const target = this.#game[PLACES][x][y];
			if (target?.[TYPE] === CHARACTER && target[HAS_SHIELD]) {
				// Il revient.
				return score - (character[HAS_SHIELD] ? 0 : KILL);
			}
			score += this.#rateHit(target);
		}
		return score;
	}

	/** @param {number|null} way direction choisie avec la carte */
	rate(character, kind, way) {
		switch (kind) {
			case MISSILE:
				return this.#rateHit(this.#findFirst(character, character[DIRECTION]));
			case LASER:
				return sum([...WAYS.keys()], one => Math.max(0, this.#rateHit(this.#findFirst(character, one))));
			case RAY:
				return this.#rateRay(character);
			case ROCK: {
				const [dx, dy] = WAYS[character[DIRECTION]];
				const target = this.#game[PLACES][character[COLUMN] + dx]?.[character[ROW] + dy];
				return target?.[TYPE] === CHARACTER ? this.#rateKill(target) : 0.5;
			}
			case SHIELD:
				return WAYS.some((_, one) => this.#enemies.includes(this.#findFirst(character, one))) ? 3 : 1;
			case GLASSES:
			case MINE:
				return 0.8;
			case STEP:
				return this.#rateStep([character], way);
			case SLIDE:
				return this.#rateSlide(character, way);
			case ALL_STEP:
				return this.#rateStep(this.#own, way);
			default:
				return kind in STEPS ? this.#rateStep([character], STEPS[kind]) : this.#rateStep(this.#own, ALL_STEPS[kind]);
		}
	}
}

function listWays(game, character, kind) {
	if (kind === STEP || kind === SLIDE) {
		return [0, 1, 2, 3].filter(way => (character[FIND_TARGET](way) ?? null) !== null);
	}
	return kind === ALL_STEP ? [0, 1, 2, 3].filter(way => game[FIND_EXITS]()[way]) : [null];
}

export function choose(game, { classes, level, random }) {
	const { mistakes, isTactical } = LEVELS[level];
	const cards = game[CARDS].filter(card => card[IS_MINE]);
	const battle = new Battle(
		game,
		cards.map(card => card[KIND][1]),
		isTactical,
	);
	const useless = new Set();
	const moves = battle.own.flatMap(character => {
		character[CHOOSE]();
		return cards.flatMap(card => {
			if (card[IS_USELESS]) {
				useless.add(card);
				return [];
			}
			const kind = card[KIND][1];
			return listWays(game, character, kind).map(way => ({
				card,
				character,
				way,
				score: battle.rate(character, kind, way) - (isTactical && WEAPONS.includes(kind) ? WEAPON_COST : 0),
			}));
		});
	});
	const isMistaken = random() < mistakes && moves.length > 0;
	const best = isMistaken ? pick(moves, random) : pickBest(moves, ({ score }) => score, random);
	const { [NEW_CARDS]: more, [MAX_CARDS]: most } = classes[CONSTANTS];
	const count = game[FIND_CARDS](true).length;
	const isFull = isTactical ? count + more > most : count === most;
	const least = isFull ? (isTactical ? USELESS_CARD : NOT_DANGEROUS) : ENOUGH;
	if (best !== null && (isMistaken || best.score >= least)) {
		return goOn(1, best.card[ID], best.character[ID], best.way);
	}
	if (useless.size > 0 && count + more > most) {
		// Fait de la place pour de meilleures cartes.
		return goOn(3, useless.values().next().value[ID]);
	}
	return endTurn(2, Math.floor(Math.min(count + more, most)) - count);
}

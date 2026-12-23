import { PLACES, endTurn, goOn, pick, pickBest, sum } from './choices.js';

/** Côtés d'un champ, et champ de l'autre côté. */
const SIDES = [
	['_propfixed0', 0, -1],
	['_propfixed1', 1, 0],
	['_propfixed2', 0, 1],
	['5', -1, 0],
];
const FENCES = '4AF';
/** Contenu du champ : rien, un mouton ou une vache. */
const CONTENT = '_propfixed4';
const POINTS = [1, 3, 6];
const CLOSES = '-*Nt4(';
const CLOSES_NEXT = '3Usn[';

/** Coups au hasard, robots qui voient les enclos se fermer en chaîne, et ceux qui calculent la fin de la partie. */
const LEVELS = [
	{ mistakes: 0.12, seesChains: false, seesEnd: false },
	{ mistakes: 0.015, seesChains: true, seesEnd: false },
	{ mistakes: 0, seesChains: true, seesEnd: true },
];
/** Au-delà, la fin de la partie est encore trop loin pour être calculée. */
const [MAX_SAFE, MAX_POSITIONS] = [7, 12_000];
/** Positions calculées avant de laisser la page respirer : voir Robot. */
const PAUSE = 100;

class Farm {
	/** Barrières à poser, avec le ou les champs qu'elles touchent. */
	gates = [];
	#fields = new Map();
	#known = new Map();
	#count = 0;

	constructor(places) {
		places.forEach((column, x) =>
			column.forEach((field, y) => {
				if (field) {
					this.#fields.set(field, { points: POINTS[field[CONTENT]] ?? 1, gates: [] });
				}
			}),
		);
		places.forEach((column, x) =>
			column.forEach((field, y) =>
				SIDES.forEach(([side, dx, dy], i) => {
					const next = places[x + dx]?.[y + dy];
					// Une barrière entre deux champs ne compte qu'une fois.
					if (field && !field[FENCES][side] && (!next || i === 1 || i === 2)) {
						const fields = [field, next].filter(Boolean).map(one => this.#fields.get(one));
						const gate = { x, y, side, field, fields, bit: 1n << BigInt(this.gates.length), isOpen: true };
						fields.forEach(one => one.gates.push(gate));
						this.gates.push(gate);
					}
				}),
			),
		);
	}

	#countOpen(field) {
		let count = 0;
		for (const { isOpen } of field.gates) {
			count += isOpen ? 1 : 0;
		}
		return count;
	}

	listOpen() {
		return this.gates.filter(({ isOpen }) => isOpen);
	}

	/** Points gagnés en fermant cette barrière. */
	measure({ fields }) {
		return sum(fields, field => (this.#countOpen(field) === 1 ? field.points : 0));
	}

	/** Points des champs auxquels il ne manquerait plus qu'une barrière. */
	measureRisk({ fields }) {
		return sum(fields, field => (this.#countOpen(field) === 2 ? field.points : 0));
	}

	/** Points que l'adversaire peut prendre à la suite après ce coup. */
	measureGift(gate) {
		const closed = [gate];
		let total = 0;
		gate.isOpen = false;
		for (let next = gate; next !== undefined; next = this.listOpen().find(one => this.measure(one) > 0)) {
			if (next !== gate) {
				total += this.measure(next);
				next.isOpen = false;
				closed.push(next);
			}
		}
		closed.forEach(one => (one.isOpen = true));
		return total;
	}

	/** Coups qui méritent d'être calculés : un par chaîne suffit. */
	#listUseful() {
		const open = this.listOpen();
		const closing = open.find(gate => this.measure(gate) > 0);
		if (closing !== undefined) {
			// Laisser les deux derniers champs d'une chaîne oblige l'adversaire à ouvrir la suivante.
			const others = closing.fields.flatMap(({ gates }) => gates.filter(gate => gate.isOpen && this.measure(gate) === 0));
			return [closing, ...others];
		}
		const seen = new Set();
		return open.filter(gate => {
			if (seen.has(gate) || this.measureRisk(gate) === 0) {
				return !seen.has(gate);
			}
			const chain = new Set([gate]);
			for (const { fields } of chain) {
				fields
					.filter(field => this.#countOpen(field) === 2)
					.forEach(({ gates }) => gates.filter(one => one.isOpen).forEach(one => chain.add(one)));
			}
			// Entre deux champs seuls, la barrière du milieu ne laisse pas ce choix à l'adversaire.
			if (chain.size === 3 && gate.fields.filter(field => this.#countOpen(field) === 2).length < 2) {
				return false;
			}
			chain.forEach(one => seen.add(one));
			return true;
		});
	}

	/** Avance du joueur dont c'est le tour, si chacun joue au mieux jusqu'à la fin : null si c'est trop long à calculer. */
	*#solve(open) {
		if (open === 0n) {
			return 0;
		}
		if (this.#known.has(open)) {
			return this.#known.get(open);
		}
		if (++this.#count > MAX_POSITIONS) {
			return null;
		}
		if (this.#count % PAUSE === 0) {
			yield;
		}
		const { score } = yield* this.findBest(open);
		this.#known.set(open, score);
		return score;
	}

	/** @return {{ gate: object, score: number|null }} */
	*findBest(open = this.gates.reduce((bits, { bit }) => bits | bit, 0n)) {
		const best = { gate: null, score: -Infinity };
		for (const gate of this.#listUseful()) {
			const points = this.measure(gate);
			gate.isOpen = false;
			const next = yield* this.#solve(open & ~gate.bit);
			gate.isOpen = true;
			if (next === null) {
				return { gate: null, score: null };
			}
			// Qui ferme un champ rejoue.
			const score = points > 0 ? points + next : -next;
			if (score > best.score) {
				Object.assign(best, { gate, score });
			}
		}
		return best;
	}
}

function* findGate(farm, { mistakes, seesChains, seesEnd }, random) {
	const { gates } = farm;
	if (random() < mistakes) {
		return pick(gates, random);
	}
	const isSafe = gate => farm.measureRisk(gate) === 0 && farm.measure(gate) === 0;
	if (seesEnd && gates.filter(isSafe).length <= MAX_SAFE) {
		const { gate } = yield* farm.findBest();
		if (gate !== null) {
			return gate;
		}
	}
	// Trois côtés sont un cadeau pour l'adversaire, qui ferme le champ, et parfois les suivants.
	const measureLoss = gate => (seesChains ? farm.measureGift(gate) : farm.measureRisk(gate));
	return pickBest(gates, gate => farm.measure(gate) * 100 - measureLoss(gate), random);
}

export function* choose(game, { level, random }) {
	const { x, y, side, field } = yield* findGate(new Farm(game[PLACES]), LEVELS[level], random);
	const wanted = Object.fromEntries(SIDES.map(([one]) => [one, one === side]));
	const sides = { ...wanted, [CONTENT]: field[CONTENT] };
	return [(game[CLOSES](field, sides) || game[CLOSES_NEXT](x, y, sides) ? goOn : endTurn)(1, x, y, sides)];
}

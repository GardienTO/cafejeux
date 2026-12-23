import { AROUND, PLACES, endTurn, listPairs, pick, pickBest, sum } from './choices.js';

const [COLUMNS, ROWS] = [6, 4];
const HAND = '=} 1';
const TYPE = '6MQB';
const POWER = '+h9w3';
const OWNER = '*J}8)';
/** Numéro de ce joueur : 0 ou 1. Les cartes de personne ont 2. */
const PLAYER = '5,F';
const NOBODY = 2;

/** Coups au hasard, poids de ce que l'adversaire peut prendre ensuite, et prix d'une carte forte. */
const LEVELS = [
	{ mistakes: 0.4, fear: 0, thrift: 0 },
	{ mistakes: 0.1, fear: 0.3, thrift: 0 },
	{ mistakes: 0, fear: 1, thrift: 0.3 },
];
/** Le robot ne regarde pas la main de l'adversaire : il imagine ses cartes. */
const OTHER_CARDS = listPairs(3, 3).map(([type, i]) => ({ [TYPE]: type, [POWER]: 1 + 2.5 * i }));

const beats = (card, other) => card[TYPE] === (other[TYPE] + 1) % 3 || (card[TYPE] === other[TYPE] && card[POWER] > other[POWER]);

export function choose(game, { level, random }) {
	const { mistakes, fear, thrift } = LEVELS[level];
	const places = listPairs(COLUMNS, ROWS);
	const cards = places.map(([x, y]) => game[PLACES][x]?.[y] ?? null);
	const free = [...places.keys()].filter(i => cards[i] === null);
	const around = places.map(([x, y]) =>
		AROUND.map(([dx, dy]) => places.findIndex(([otherX, otherY]) => otherX === x + dx && otherY === y + dy)).filter(
			i => i >= 0,
		),
	);

	/** Cartes prises en posant celle-ci : une carte de l'adversaire compte double. */
	const listTaken = (card, place, player) =>
		around[place].filter(i => cards[i] !== null && cards[i][OWNER] !== player && beats(card, cards[i]));
	const rate = taken => sum(taken, i => (cards[i][OWNER] === NOBODY ? 1 : 2));
	const score = ([card, place]) => {
		const taken = listTaken(card, place, game[PLAYER]);
		const gain = rate(taken);
		if (fear === 0) {
			return gain;
		}
		// Pose la carte le temps de chercher les réponses.
		const before = taken.map(i => cards[i]);
		taken.forEach(i => (cards[i] = { ...cards[i], [OWNER]: game[PLAYER] }));
		cards[place] = { [TYPE]: card[TYPE], [POWER]: card[POWER], [OWNER]: game[PLAYER] };
		const others = free.filter(i => i !== place);
		const loss = sum(OTHER_CARDS, other => Math.max(0, ...others.map(i => rate(listTaken(other, i, 1 - game[PLAYER])))));
		cards[place] = null;
		taken.forEach((i, rank) => (cards[i] = before[rank]));
		return gain - (fear * loss) / OTHER_CARDS.length - thrift * card[POWER];
	};
	const moves = game[HAND].flatMap(card => free.map(place => [card, place]));
	const [card, place] = random() < mistakes ? pick(moves, random) : pickBest(moves, score, random);
	return endTurn(1, card[TYPE], card[POWER], ...places[place]);
}

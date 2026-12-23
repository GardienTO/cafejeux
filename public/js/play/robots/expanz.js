import { AROUND, PLACES, TEAM, X, Y, endTurn, listPairs, pick, pickBest } from './choices.js';

const SIZE = 20;
const COLORS = 5;
const FIND_TERRITORY = '9dEy_';
const LIST_PLACES = '+M -)';
const COLOR = '*J}8)';
/**
 * Poids du tour suivant, couleurs au hasard et nombre de départs qui lui conviennent : il ne part pas toujours de la même
 * place. Le meilleur cherche ses coups avec les réponses de l'adversaire, sur `depth` tours.
 */
const LEVELS = [
	{ depth: 1, nextTurn: 0, mistakes: 0.45, starts: 60 },
	{ depth: 1, nextTurn: 0.6, mistakes: 0.05, starts: 12 },
	{ depth: 6, nextTurn: 0, mistakes: 0, starts: 4 },
];
const MIN_DISTANCE = 6;
/** Une place à prendre au tour suivant vaut moins qu'une place prise. */
const NEARBY = 0.3;

const keyOf = (x, y) => y * SIZE + x;

function findNeighbours(colors, territory) {
	const taken = Array.from({ length: COLORS }, () => new Set());
	const visit = (key, isTaken) => {
		for (const [dx, dy] of AROUND) {
			const [x, y] = [(key % SIZE) + dx, Math.floor(key / SIZE) + dy];
			const next = keyOf(x, y);
			if (x < 0 || y < 0 || x >= SIZE || y >= SIZE || territory.has(next)) {
				continue;
			}
			const color = colors[next];
			if (color !== null && !taken[color].has(next) && (isTaken === null || isTaken === color)) {
				taken[color].add(next);
				visit(next, color);
			}
		}
	};
	territory.forEach(key => visit(key, null));
	return taken;
}

const countBest = (neighbours, forbidden) => Math.max(...neighbours.map(({ size }, color) => (color === forbidden ? 0 : size)));

function chooseStart(colors, opponent, starts, random) {
	const isFar = ([x, y]) => opponent.every(place => Math.hypot(place[X] - x, place[Y] - y) >= MIN_DISTANCE);
	const places = listPairs(SIZE, SIZE).filter(([x, y]) => colors[keyOf(x, y)] !== null && isFar([x, y]));
	const scores = new Map(
		places.map(start => {
			const sizes = findNeighbours(colors, new Set([keyOf(...start)])).map(({ size }) => size);
			return [start, sizes.reduce((total, size) => total + size, 0)];
		}),
	);
	return pick(places.sort((a, b) => scores.get(b) - scores.get(a)).slice(0, starts), random);
}

/** Territoire et couleur de chaque joueur : c'est au premier de jouer. */
function search(colors, own, theirs, depth, worst, best) {
	const isFree = colors.map((color, key) => (own.places.has(key) || theirs.places.has(key) ? null : color));
	const neighbours = findNeighbours(isFree, own.places);
	const moves = [...neighbours.keys()]
		.filter(color => color !== theirs.color && neighbours[color].size > 0)
		.sort((a, b) => neighbours[b].size - neighbours[a].size);
	const near = moves.reduce((total, color) => total + neighbours[color].size, 0);
	if (depth === 0 || moves.length === 0) {
		const others = findNeighbours(isFree, theirs.places).reduce((total, { size }) => total + size, 0);
		return { score: own.places.size - theirs.places.size + NEARBY * (near - others), color: moves[0] };
	}
	const found = { score: -Infinity, color: moves[0] };
	for (const color of moves) {
		const next = { color, places: new Set([...own.places, ...neighbours[color]]) };
		const score = -search(colors, theirs, next, depth - 1, -best, -Math.max(worst, found.score)).score;
		if (score > found.score) {
			Object.assign(found, { score, color });
		}
		if (score >= best) {
			break;
		}
	}
	return found;
}

export function choose(game, { level, random }) {
	const { depth, nextTurn, mistakes, starts } = LEVELS[level];
	const colors = listPairs(SIZE, SIZE).map(([x, y]) => game[PLACES][y][x][COLOR] ?? null);
	const own = game[FIND_TERRITORY](game[TEAM])[LIST_PLACES]();
	const opponent = game[FIND_TERRITORY](!game[TEAM]);
	if (own.length === 0) {
		return endTurn(1, ...chooseStart(colors, toArray(opponent[LIST_PLACES]()), starts, random));
	}
	const [territory, others] = [own, opponent[LIST_PLACES]()].map(
		list => new Set(toArray(list).map(place => keyOf(place[X], place[Y]))),
	);
	const neighbours = findNeighbours(colors, territory);
	const moves = [...neighbours.keys()].filter(one => one !== opponent[COLOR] && neighbours[one].size > 0);
	if (random() < mistakes) {
		return endTurn(2, pick(moves, random));
	}
	if (depth > 1) {
		const players = [{ places: territory }, { places: others, color: opponent[COLOR] }];
		return endTurn(2, search(colors, ...players, depth, -Infinity, Infinity).color);
	}
	const color = pickBest(
		moves,
		one =>
			neighbours[one].size + nextTurn * countBest(findNeighbours(colors, new Set([...territory, ...neighbours[one]])), one),
		random,
	);
	return endTurn(2, color);
}

/** Le programme a son propre genre de listes. */
function toArray(list) {
	const items = [];
	for (const iterator = list.iterator(); iterator['1ll a']();) {
		items.push(iterator['7Y-7']());
	}
	return items;
}

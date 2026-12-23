import { AROUND, PLACES, TEAM, endTurn, goOn, listPairs, pick, pickBest } from './choices.js';

const SIZE = 7;
/** Cartes sur la table, à prendre avant la partie. */
const TABLE = ',X2))';
const HAND = '}Euw)(';
const KIND = '6MQB';
/** Une carte déjà jouée n'a plus d'image. */
const PICTURE = '}J';
const [ANVIL, HELP, SHOVEL, CONVERSION, TRAP] = [0, 3, 6, 7, 11];
/** Cartes qui n'ont besoin de rien : jouer deux fois, prendre la carte de l'adversaire, retourner son prochain coup. */
const SIMPLE = [2, 4, 8];

const EFFECTS = '0q]hS';
const HAS_USED_CARD = ' *GYS';
const IS_DOUBLED = '5+mmJ(';

const GROUND = '=1f]F';
const GROUNDS = '1NWFo';
const HOLE = ';6eet';
const FREE = '=FEN';
const TAKEN = '12E_';
const PIECE = '5 xA+';
/** Une pièce en pierre ne bouge plus. */
const IS_STONE = ',3XmF';
const OWN_TEAM = '1j+9R';

const [NOTHING, OWN, THEIRS, OWN_STONE, THEIR_STONE, FALL] = ['', 'own', 'theirs', 'own stone', 'their stone', 'fall'];
const isStone = what => what === OWN_STONE || what === THEIR_STONE;
/**
 * Coups vus d'avance, celui du robot compris, coups au hasard et chance de jouer une carte. Même le meilleur va parfois
 * n'importe où : sinon, deux joueurs prudents pourraient aller et venir sans fin.
 */
const LEVELS = [
	{ depth: 1, mistakes: 0.35, cards: 0.2 },
	{ depth: 4, mistakes: 0.12, cards: 0.4 },
	{ depth: 7, mistakes: 0.02, cards: 0.8 },
];

function read(game, { [HOLE]: hole, [TAKEN]: taken }) {
	return game[PLACES].map(row =>
		row.map(place => {
			if (place[GROUND] === taken) {
				const isOwn = place[PIECE][TEAM] === game[OWN_TEAM];
				return place[PIECE][IS_STONE] ? (isOwn ? OWN_STONE : THEIR_STONE) : isOwn ? OWN : THEIRS;
			}
			return place[GROUND] === hole ? FALL : NOTHING;
		}),
	);
}

const EVERYWHERE = listPairs(SIZE, SIZE);
/** Places dans l'ordre d'un coup : celles de devant partent d'abord. */
const ORDERS = new Map(
	AROUND.map(way => [way, EVERYWHERE.toSorted(([ax, ay], [bx, by]) => (bx - ax) * way[0] + (by - ay) * way[1])]),
);

/** Toutes les pièces d'un joueur avancent d'une place. Elles poussent les autres, et peuvent tomber. */
function push(board, who, way) {
	const [dx, dy] = way;
	const next = board.map(row => [...row]);
	const shift = (x, y) => {
		const what = next[y][x];
		const target = next[y + dy]?.[x + dx] ?? FALL;
		if (isStone(what) || (target !== NOTHING && target !== FALL && !shift(x + dx, y + dy))) {
			return false;
		}
		if (target !== FALL) {
			next[y + dy][x + dx] = what;
		}
		next[y][x] = NOTHING;
		return true;
	};
	for (const [x, y] of ORDERS.get(way)) {
		if (board[y][x] === who && next[y][x] === who) {
			shift(x, y);
		}
	}
	return next;
}

function rate(board) {
	let score = 0;
	board.forEach((row, y) =>
		row.forEach((what, x) => {
			if (what !== NOTHING && what !== FALL) {
				// Le milieu est plus sûr que les bords.
				const value = 10 + Math.min(x, y, SIZE - 1 - x, SIZE - 1 - y);
				score += what === OWN || what === OWN_STONE ? value : -value;
			}
		}),
	);
	return score;
}

/**
 * Meilleur résultat pour le joueur qui joue. Hors des deux derniers nombres il ne compte pas : les joueurs ne le
 * laisseraient pas arriver.
 */
function search(board, who, depth, lowest = -Infinity, highest = Infinity) {
	if (depth === 0) {
		return rate(board);
	}
	let best = who === OWN ? -Infinity : Infinity;
	for (const way of AROUND) {
		const score = search(push(board, who, way), who === OWN ? THEIRS : OWN, depth - 1, lowest, highest);
		if (who === OWN) {
			best = Math.max(best, score);
			lowest = Math.max(lowest, best);
		} else {
			best = Math.min(best, score);
			highest = Math.min(highest, best);
		}
		if (lowest >= highest) {
			break;
		}
	}
	return best;
}

function listCards(game, board, { [FREE]: free }, random) {
	const enemies = EVERYWHERE.filter(([x, y]) => board[y][x] === THEIRS);
	const targets = {
		[ANVIL]: enemies,
		[CONVERSION]: enemies,
		[TRAP]: EVERYWHERE.filter(
			([x, y]) =>
				game[PLACES][y][x][GROUND] === free &&
				AROUND.some(([dx, dy]) => board[y + dy]?.[x + dx] === THEIRS) &&
				AROUND.every(([dx, dy]) => board[y + dy]?.[x + dx] !== OWN),
		),
		[SHOVEL]: Array.from({ length: SIZE }, (_, x) => [x, null]).filter(
			([x]) => board.filter(row => row[x] === THEIRS).length > board.filter(row => row[x] === OWN).length + 1,
		),
		[HELP]: [[Math.floor(random() * 1000), null]],
	};
	return Array.from(game[HAND], (card, index) => ({ card, index })).flatMap(({ card, index }) => {
		const usable = (card[PICTURE] ?? null) !== null;
		const choices = SIMPLE.includes(card[KIND]) ? [[null, null]] : (targets[card[KIND]] ?? []);
		return usable && choices.length > 0 ? [[index, ...pick(choices, random)]] : [];
	});
}

export function choose(game, { classes, level, random }) {
	const { depth, mistakes, cards: cardChance } = LEVELS[level];
	if (game[TABLE].length > 0) {
		return endTurn(1, Math.floor(random() * game[TABLE].length));
	}
	const board = read(game, classes[GROUNDS]);
	if (game[EFFECTS][HAS_USED_CARD] !== true && random() < cardChance) {
		const cards = listCards(game, board, classes[GROUNDS], random);
		if (cards.length > 0) {
			return goOn(2, ...pick(cards, random));
		}
	}
	const way =
		random() < mistakes
			? pick(AROUND, random)
			: pickBest(AROUND, one => search(push(board, OWN, one), THEIRS, depth - 1), random);
	return endTurn(game[EFFECTS][IS_DOUBLED] === true ? 4 : 3, [AROUND.indexOf(way)]);
}

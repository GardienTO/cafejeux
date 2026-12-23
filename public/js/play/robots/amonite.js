import { PLACES, TEAM, X, Y, endTurn, pick } from './choices.js';

const SHELL = '8sd[6';

/** Coups vus d'avance, celui du robot compris, et coups au hasard. */
const LEVELS = [
	{ depth: 1, mistakes: 0.35 },
	{ depth: 1, mistakes: 0.05 },
	{ depth: 3, mistakes: 0 },
];
const WON = 1000;
/** Prendre un coquillage aide l'adversaire à réunir les siens : ses groupes comptent un peu moins que ceux du robot. */
const THEIRS = 0.8;

/** Une place du plateau est un nombre. Les rangées sont décalées : une place en touche six autres. */
const SIZE = 16;
const LINES = [SIZE, 1, SIZE + 1];
const WAYS = LINES.flatMap(step => [step, -step]);
const keyOf = place => (place[X] + 1) * SIZE + place[Y] + 1;

function measure(a, b) {
	const dx = Math.floor(a / SIZE) - Math.floor(b / SIZE);
	const dy = (a % SIZE) - (b % SIZE);
	return Math.max(Math.abs(dx), Math.abs(dy), Math.abs(dx - dy));
}

/** Le joueur qui n'a qu'un groupe gagne. */
function countGroups(own) {
	const left = new Set(own);
	let count = 0;
	for (const first of left) {
		count++;
		left.delete(first);
		const pending = [first];
		while (pending.length > 0) {
			const place = pending.pop();
			for (const way of WAYS) {
				if (left.delete(place + way)) {
					pending.push(place + way);
				}
			}
		}
	}
	return count;
}

function rate(own) {
	let spread = Infinity;
	for (const middle of own) {
		let total = 0;
		for (const place of own) {
			total += measure(middle, place);
		}
		spread = Math.min(spread, total);
	}
	const groups = countGroups(own);
	return groups === 1 ? -WON : groups * 3 + spread;
}

/** Un coquillage avance d'autant de places qu'il y en a sur sa ligne, par-dessus les siens seulement. */
function* listMoves(board, own, theirs) {
	for (const from of own) {
		for (const step of LINES) {
			let count = 1;
			for (const way of [step, -step]) {
				for (let place = from + way; board.has(place); place += way) {
					count += own.has(place) || theirs.has(place) ? 1 : 0;
				}
			}
			for (const way of [step, -step]) {
				const to = from + way * count;
				let isFree = board.has(to) && !own.has(to);
				for (let place = from + way; isFree && place !== to; place += way) {
					isFree = !theirs.has(place);
				}
				if (isFree) {
					yield { from, to };
				}
			}
		}
	}
}

/** Joue le temps de regarder la suite. */
function tryMove({ from, to }, own, theirs, look) {
	const isTaken = theirs.delete(to);
	own.delete(from);
	own.add(to);
	const seen = look();
	own.delete(to);
	own.add(from);
	if (isTaken) {
		theirs.add(to);
	}
	return seen;
}

/** Ce que vaut le jeu pour celui qui vient de jouer. */
const rateBoth = (own, theirs) => rate(theirs) * THEIRS - rate(own);

/** Le meilleur coup de l'adversaire est le pire pour le joueur. */
function search(board, own, theirs, depth, worst, best) {
	const moves = [...listMoves(board, own, theirs)]
		.map(move => ({ ...move, score: tryMove(move, own, theirs, () => rateBoth(own, theirs)) }))
		.sort((a, b) => b.score - a.score);
	if (moves.length === 0) {
		return 0;
	}
	if (depth === 1 || moves[0].score > WON / 2) {
		return moves[0].score;
	}
	let score = -Infinity;
	for (const move of moves) {
		score = Math.max(
			score,
			tryMove(move, own, theirs, () => -search(board, theirs, own, depth - 1, -best, -Math.max(worst, score))),
		);
		if (score >= best) {
			break;
		}
	}
	return score;
}

export function* choose(game, { level, random }) {
	const { depth, mistakes } = LEVELS[level];
	const places = new Map(
		game[PLACES].flat()
			.filter(Boolean)
			.map(place => [keyOf(place), place]),
	);
	const [own, theirs] = [true, false].map(
		isOwn =>
			new Set(
				[...places.keys()].filter(
					key => places.get(key)[SHELL] && (places.get(key)[SHELL][TEAM] === game[TEAM]) === isOwn,
				),
			),
	);
	const moves = [...listMoves(places, own, theirs)]
		.map(move => ({ ...move, score: tryMove(move, own, theirs, () => rateBoth(own, theirs)), chance: random() }))
		.sort((a, b) => b.score - a.score || a.chance - b.chance);
	let best = random() < mistakes ? pick(moves, random) : moves[0];
	if (depth > 1 && best.score < WON / 2) {
		let score = -Infinity;
		for (const move of moves) {
			const next = tryMove(move, own, theirs, () => -search(places, theirs, own, depth - 1, -Infinity, -score));
			if (next > score) {
				[score, best] = [next, move];
			}
			yield;
		}
	}
	const [from, to] = [places.get(best.from), places.get(best.to)];
	return [endTurn(1, from[X], from[Y], to[X], to[Y])];
}

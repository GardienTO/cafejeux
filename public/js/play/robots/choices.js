/**
 * Commun aux robots. Un robot regarde les objets du programme d'origine, dont les noms sont illisibles
 * (client/names.js) ; ceux des coups sont aussi dans server/judge/rules/. `choose(program, { classes, level, random })` rend
 * un coup permis à cet instant, ou plusieurs qui se suivent : voir endTurn() et goOn(). Un long calcul est un générateur,
 * qui rend la main souvent : voir Robot. `level` est le rang du robot dans ses LEVELS : facile, moyen ou difficile.
 */

/** Place de beaucoup d'objets des jeux. */
export const X = '((';
export const Y = ')(';
/** Plateau de la plupart des jeux : une liste de listes. */
export const PLACES = ';AH0';
export const TEAM = '{9,B';
/** Haut, bas, gauche et droite. */
export const AROUND = [
	[0, -1],
	[0, 1],
	[-1, 0],
	[1, 0],
];

/** Les programmes ne lisent pas le nom d'un message, qui vient en premier. */
const NAME = 'robot';

/** Coup après lequel l'adversaire joue. */
export const endTurn = (kind, ...fields) => ({ data: [NAME, kind, ...fields], isTurnDone: true });

/** Coup après lequel le robot rejoue. */
export const goOn = (kind, ...fields) => ({ data: [NAME, kind, ...fields], isTurnDone: false });

export const pick = (list, random) => list[Math.floor(random() * list.length)];

export const sum = (list, measure) => list.reduce((total, one) => total + measure(one), 0);

/** Le même score ne donne pas toujours le même coup. */
export function pickBest(list, measure, random) {
	let [best, highest] = [null, -Infinity];
	for (const one of list) {
		const score = measure(one) + random() * 0.01;
		if (score > highest) {
			[best, highest] = [one, score];
		}
	}
	return best;
}

export const listPairs = (width, height) => Array.from({ length: width * height }, (_, i) => [i % width, Math.floor(i / width)]);

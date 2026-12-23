import { ENDS, GOES_ON, placeAt } from './answers.js';

/** Côtés d'un champ : haut, droite, bas, gauche. */
const SIDES = ['_propfixed0', '_propfixed1', '_propfixed2', '5'];
const FENCES = '4AF';
const CENTER = '4';
const IS_BETWEEN = '1Tqf3';
const [X, Y] = ['((', ')('];
/** Contenu du champ. */
const CONTENT = '_propfixed4';
/** Les barrières ferment ce champ, ou celui d'en face. */
const CLOSES = '-*Nt4(';
const CLOSES_NEXT = '3Usn[';
const CONSTANTS = '=(,aA';
const SIZE = '4bqds';

/** Côtés désignés par un clic dans le champ : il peut y en avoir deux sur une diagonale. */
function findSides(field, size, x, y) {
	const corners = [
		[0, 0],
		[size, 0],
		[size, size],
		[0, size],
	].map(([left, top]) => ({ [X]: left, [Y]: top }));
	const point = { [X]: x, [Y]: y };
	return SIDES.filter(
		(side, i) => field[IS_BETWEEN](corners[i], corners[(i + 1) % 4], field[CENTER], point) && !field[FENCES][side],
	);
}

/** Points à cliquer pour obtenir tout ce qu'un champ peut donner. */
function listPoints(size) {
	const half = Math.floor(size / 2);
	const diagonals = Array.from({ length: Math.ceil(size) }, (_, i) => [
		[i, i],
		[i, Math.ceil(size) - i],
	]).flat();
	return [[half, 1], [size - 1, half], [half, size - 1], [1, half], ...diagonals];
}

export const ferme = {
	/** Pose une barrière. Qui ferme un champ rejoue. */
	1(game, [x, y, sides], { classes }) {
		const field = placeAt(game, x, y);
		const names = Object.keys(sides ?? {}).filter(name => typeof sides[name] === 'boolean');
		if (names.length !== SIDES.length || Object.keys(sides).length !== SIDES.length + 1) {
			return false;
		}
		const wanted = SIDES.filter(side => sides[side] === true).join();
		const size = classes[CONSTANTS][SIZE];
		const isWanted = point => findSides(field, size, ...point).join() === wanted;
		if (wanted === '' || sides[CONTENT] !== field[CONTENT] || !listPoints(size).some(isWanted)) {
			return false;
		}
		return game[CLOSES](field, sides) || game[CLOSES_NEXT](x, y, sides) ? GOES_ON : ENDS;
	},
};

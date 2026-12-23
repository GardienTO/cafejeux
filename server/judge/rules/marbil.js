import { ENDS, X, Y } from './answers.js';

const TABLE = '{p39';
const BALLS = '9Z(8';
/** Les messages n'ont que des nombres entiers : les angles et les forces sont multipliés par ce nombre. */
const PRECISION = 10_000;
/** Les derniers chiffres des puissances et des angles changent d'un navigateur à l'autre. Distance en pixels. */
const TOLERANCE = 1;

export const marbil = {
	/** Tire la bille blanche. Le message répète la place des billes, pour l'adversaire. */
	1(game, [angle, power, places]) {
		const balls = game[TABLE][BALLS];
		const isThere = ([x, y], i) => Math.hypot(x - balls[i][X], y - balls[i][Y]) <= TOLERANCE;
		return (
			Number.isFinite(angle) &&
			Math.abs(angle) <= Math.PI * PRECISION + 1 &&
			power >= 0 &&
			power <= PRECISION &&
			Array.isArray(places) &&
			places.length === balls.length &&
			places.every(isThere) &&
			ENDS
		);
	},
};

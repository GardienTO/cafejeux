import { ENDS, X, Y } from './answers.js';

const BOARD = '=HU11';
/** Où va une pièce qui entre par une place, ou null. */
const FIND_ENTRY = ';_4,,';
const DIRECTION_X = '{2';
const DIRECTION_Y = '}2';

export const quat = {
	/** Pose une pièce. */
	1(game, [x, y, directionX, directionY]) {
		const entry = Number.isInteger(x) && Number.isInteger(y) ? game[BOARD][FIND_ENTRY](x, y) : null;
		const isEntry =
			entry !== null &&
			entry[X] === x &&
			entry[Y] === y &&
			entry[DIRECTION_X] === directionX &&
			entry[DIRECTION_Y] === directionY;
		return isEntry && ENDS;
	},
};

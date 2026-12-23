import { ENDS, isWhole, placeAt } from './answers.js';

const HAND = '=} 1';
const TYPE = '6MQB';
const POWER = '+h9w3';
const [COLUMNS, ROWS] = [6, 4];

export const trifus = {
	/** Pose une carte sur la table. */
	1(game, [type, power, x, y]) {
		const isInHand = game[HAND].some(card => card[TYPE] === type && card[POWER] === power);
		return isInHand && isWhole(x, COLUMNS) && isWhole(y, ROWS) && placeAt(game, x, y) === null && ENDS;
	},
};

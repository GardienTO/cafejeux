import { ENDS, placeAt, X, Y } from './answers.js';

const SHELL = '8sd[6';
const TEAM = '{9,B';
const FIND_MOVES = '4 ETZ';

export const amonite = {
	/** Déplace un coquillage. */
	1(game, [fromX, fromY, toX, toY]) {
		const shell = placeAt(game, fromY, fromX)[SHELL];
		return shell[TEAM] === game[TEAM] && shell[FIND_MOVES]().some(place => place[X] === toX && place[Y] === toY) && ENDS;
	},
};

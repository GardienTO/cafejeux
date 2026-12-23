import { at, ENDS, placeAt } from './answers.js';

const TEAM = '{9,B';
const FIND_TERRITORY = '9dEy_';
const LIST_PLACES = '+M -)';
const FIND_NEIGHBOURS = '4 ETZ';
const COLOR = '*J}8)';

const isEmpty = territory => territory[LIST_PLACES]().length === 0;

export const expanz = {
	/** Choisit la case de départ. */
	1(game, [x, y]) {
		const isFree = (placeAt(game, y, x)[TEAM] ?? null) === null;
		return isEmpty(game[FIND_TERRITORY](game[TEAM])) && isFree && ENDS;
	},

	/** Prend les voisines d'une couleur. */
	2(game, [color]) {
		const own = game[FIND_TERRITORY](game[TEAM]);
		const other = game[FIND_TERRITORY](!game[TEAM]);
		return !isEmpty(own) && color !== other[COLOR] && at(own[FIND_NEIGHBOURS](), color).length > 0 && ENDS;
	},
};

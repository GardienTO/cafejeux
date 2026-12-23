import * as games from '../../../public/js/play/games.js';
import { amonite } from './amonite.js';
import { crumble } from './crumble.js';
import { expanz } from './expanz.js';
import { ferme } from './ferme.js';
import { hordes } from './hordes.js';
import { magmax } from './magmax.js';
import { marbil } from './marbil.js';
import { quat } from './quat.js';
import { trifus } from './trifus.js';

export const FILES = Object.fromEntries(Object.entries(games).map(([name, id]) => [id, name.toLowerCase()]));

/**
 * Règles des jeux jugés : une fonction par numéro de message, voir answers.js. Miniwar n'y est pas : son sol est une
 * image, que chaque navigateur dessine avec de petites différences.
 */
export const RULES = {
	[games.AMONITE]: amonite,
	[games.CRUMBLE]: crumble,
	[games.EXPANZ]: expanz,
	[games.FERME]: ferme,
	[games.HORDES]: hordes,
	[games.MAGMAX]: magmax,
	[games.MARBIL]: marbil,
	[games.QUAT]: quat,
	[games.TRIFUS]: trifus,
};

import { at, ENDS, GOES_ON, isWhole, placeAt } from './answers.js';

/** Cartes sur la table, à prendre avant la partie. */
const TABLE = ',X2))';
const HAND = '}Euw)(';
const SIZE = 7;
const DIRECTIONS = 4;

/** Ce que les cartes déjà jouées changent à ce tour. */
const EFFECTS = '0q]hS';
const HAS_USED_CARD = ' *GYS';
const IS_DOUBLED = '5+mmJ(';
/** « Voleur de biscuits » de l'adversaire : il prend la prochaine carte. */
const THIEF = '8_JAc';

const GROUND = '=1f]F';
const GROUNDS = '1NWFo';
const HOLE = ';6eet';
const FREE = '=FEN';
const TAKEN = '12E_';
const PIECE = '5 xA+';
const TEAM = '{9,B';
const OWN_TEAM = '1j+9R';

/** Une carte déjà jouée n'a plus d'image. */
const PICTURE = '}J';
const KIND = '6MQB';
const [ANVIL, RELAY, HELP, STONE, SHOVEL, CONVERSION, NAP, SOLO, TRAP] = [0, 1, 3, 5, 6, 7, 9, 10, 11];

/** Ce qui peut se trouver là où une carte vise. */
const TARGETS = {
	[ANVIL]: (place, { hole }) => place[GROUND] !== hole,
	[STONE]: (place, { taken }) => place[GROUND] === taken,
	[CONVERSION]: (place, { taken }) => place[GROUND] === taken,
	[SOLO]: (place, { taken }, team) => place[GROUND] === taken && place[PIECE][TEAM] === team,
	[TRAP]: (place, { free }) => place[GROUND] === free,
};

/** Cartes envoyées avec un nombre : une colonne, ou ce que le programme a tiré pour placer les nouvelles pièces. */
const NUMBERS = { [SHOVEL]: SIZE, [HELP]: 1000 };

const isReady = game => game[TABLE].length === 0;

/** Une direction voyage sous forme de liste : voir GameApi. */
const isMove = move => Array.isArray(move) && move.length === 1 && isWhole(move[0], DIRECTIONS);

export const crumble = {
	/** Prend une carte. */
	1: (game, [index]) => isWhole(index, game[TABLE].length) && ENDS,

	/** Joue une carte, avant le coup du tour. */
	2(game, [index, x, y], { classes }) {
		const card = at(game[HAND], index);
		if (!isReady(game) || game[EFFECTS][HAS_USED_CARD] === true || (card[PICTURE] ?? null) === null) {
			return false;
		}
		const kind = card[KIND];
		if (kind in TARGETS) {
			const { [FREE]: free, [TAKEN]: taken, [HOLE]: hole } = classes[GROUNDS];
			const place = placeAt(game, y, x);
			return place !== null && TARGETS[kind](place, { free, taken, hole }, game[OWN_TEAM]) && GOES_ON;
		}
		if (kind in NUMBERS) {
			return isWhole(x, NUMBERS[kind]) && y === null && GOES_ON;
		}
		const isStolen = (game[EFFECTS][THIEF] ?? null) !== null;
		if (kind === RELAY && !isStolen) {
			// Le premier des deux coups vient avec la carte.
			return isWhole(x - 1, DIRECTIONS) && y === null && GOES_ON;
		}
		return x === null && y === null && (kind === NAP && !isStolen ? ENDS : GOES_ON);
	},

	/** Pousse les pièces du joueur. */
	3: (game, [move]) => isMove(move) && isReady(game) && game[EFFECTS][IS_DOUBLED] !== true && ENDS,

	/** Les pousse deux fois. */
	4: (game, [move]) => isMove(move) && isReady(game) && game[EFFECTS][IS_DOUBLED] === true && ENDS,
};

import { ENDS, GOES_ON, isWhole, placeAt } from './answers.js';

const TEAM = '{9,B';
/** Nombres de zombies à poser : le premier est pour ce tour. */
const ZOMBIES = '6K[*y';
const CONSTANTS = '=(,aA';
const BULLETS = '+Ropu';
const MOST_KILLED = '*d+MD(';
/** Places voisines d'une autre, pour les colonnes paires et impaires. */
const AROUND = ['+JerT', '*JerT'];

const PANEL = '+LT;C(';
/** Un élément du panneau porte le numéro de son option, plus un. */
const FRAME = '8T47D(';
const IS_USED = '}TEE (';
/** Pour les éléments du panneau et pour les places. */
const IS_DISABLED = '}i3;,';
const IS_PROTECTED = '-[Dd9';

/** Choisit une option : seules les places où elle peut servir restent actives. */
const CHOOSE = '234X=(';
const CHOSEN = ',-ASl';
const RESET_PLACES = '4Jv{G(';
const RESET_PANEL = ')NN6i';

const ZOMBIE = -1;
const [STAKE, GUN, MACHINE_GUN, BOMB, SAW, WATER, BED, CAT, SHIELD, RADIO] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

const isEnabled = (game, option) => game[PANEL].some(item => item[FRAME] === option + 1 && item[IS_DISABLED] === false);

const isOpen = (game, x, y) => {
	const place = placeAt(game, x, y);
	return place !== null && !place[IS_DISABLED] && !place[IS_PROTECTED];
};

function canUse(game, option, x, y) {
	if (!isEnabled(game, option)) {
		return false;
	}
	game[CHOOSE](option);
	const isAllowed = game[CHOSEN] === option && isOpen(game, x, y);
	game[CHOSEN] = ZOMBIE;
	game[RESET_PLACES]();
	game[RESET_PANEL]();
	return isAllowed;
}

function use(expected, answer, isValid = () => true) {
	return (game, [x, y, option, team, ...others], { classes }) =>
		option === expected &&
		team === game[TEAM] &&
		isValid(others, classes[CONSTANTS], y) &&
		canUse(game, option, x, y) &&
		answer;
}

/** Passe un nombre de zombies. Le programme ne regarde pas à qui est le tour. */
function sleep(game, [option], { waiting }) {
	const beds = game[PANEL].filter(item => item[FRAME] === BED + 1 && !item[IS_USED]);
	return option === BED && beds.length > waiting.filter(([, number]) => number === 2).length && GOES_ON;
}

sleep.isAlwaysAsked = true;

/** Le programme tire combien de balles touchent la place, et où va chacune des autres. */
function isBurst([touched, lost, around], constants, y) {
	const half = Math.floor(constants[BULLETS] / 2);
	const places = constants[AROUND[y % 2]].map(place => JSON.stringify(place));
	return (
		isWhole(touched - half, half + 1) &&
		lost === constants[BULLETS] - touched &&
		Array.isArray(around) &&
		around.length === lost &&
		around.every(place => places.includes(JSON.stringify(place)))
	);
}

export const hordes = {
	/** Pose des zombies, sur l'eau ou non. */
	1(game, [x, y, count, team, option]) {
		if (count !== game[ZOMBIES][0] || team !== game[TEAM]) {
			return false;
		}
		if (option === ZOMBIE) {
			return isOpen(game, x, y) && ENDS;
		}
		return option === WATER && canUse(game, option, x, y) && GOES_ON;
	},

	2: sleep,

	3: use(MACHINE_GUN, ENDS, isBurst),
	4: use(BOMB, ENDS),
	5: use(CAT, ENDS, ([killed], constants) => isWhole(killed - 2, constants[MOST_KILLED])),
	6: use(GUN, GOES_ON),
	7: use(SAW, GOES_ON),
	8: use(STAKE, GOES_ON),
	9: use(SHIELD, ENDS),
	11: use(RADIO, GOES_ON),
};

import { ENDS, GOES_ON, isWhole } from './answers.js';

const CARDS = ',X2))';
const ID = '*B';
const IS_MINE = '(-1u';
/** Énumération haXe : son nom, son numéro et ses champs. */
const KIND = ';8,PR';
/** Le personnage choisi ne peut pas utiliser la carte. */
const IS_USELESS = '9Egfb';
const FIND_CHARACTERS = '+CD21';
const CHOOSE = '+P3J8(';
const FIND_TARGET = ']L4qa';
const FIND_EXITS = '9{-z';
const FIND_CARDS = ';ygEL(';
const CONSTANTS = '*r';
const NEW_CARDS = ']{6xG(';
const MAX_CARDS = ',rbG3';
/** Cartes qui se jouent dans une direction. */
const AIMED = [11, 12];
const MOVE = 13;
const DIRECTIONS = 4;

const findCard = (game, id) => game[CARDS].find(card => card[ID] === id && card[IS_MINE]);

/** Directions proposées par le jeu une fois un personnage et une carte choisis. */
function isDirection(game, character, kind, direction) {
	if (!AIMED.includes(kind) && kind !== MOVE) {
		return direction === null;
	}
	return (
		isWhole(direction, DIRECTIONS) &&
		(kind === MOVE ? game[FIND_EXITS]()[direction] : (character[FIND_TARGET](direction) ?? null) !== null)
	);
}

export const magmax = {
	/** Joue une carte avec un personnage. */
	1(game, [cardId, characterId, direction]) {
		const card = findCard(game, cardId);
		const canUse = character => {
			character[CHOOSE]();
			return card[IS_USELESS] ? null : isDirection(game, character, card[KIND][1], direction);
		};
		const own = game[FIND_CHARACTERS](true);
		// Les boutons d'une carte inutile à un personnage restent comme ils étaient pour le précédent.
		const isAllowed = canUse(own.find(one => one[ID] === characterId)) ?? own.some(one => canUse(one) === true);
		return isAllowed && GOES_ON;
	},

	/** Termine le tour, avec le nombre de cartes à prendre. */
	2(game, [count], { classes }) {
		const { [NEW_CARDS]: more, [MAX_CARDS]: most } = classes[CONSTANTS];
		const cards = game[FIND_CARDS](true).length;
		return count === Math.floor(Math.min(cards + more, most)) - cards && ENDS;
	},

	/** Jette une carte inutile à un personnage. */
	3(game, [cardId]) {
		const card = findCard(game, cardId);
		const isUseless = game[FIND_CHARACTERS](true).some(character => {
			character[CHOOSE]();
			return card[IS_USELESS];
		});
		return isUseless && GOES_ON;
	},
};

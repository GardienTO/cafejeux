// Forme des messages de chaque jeu, d'après resources/messages.json. Ce n'est pas un contrôle des règles : un faux coup peut avoir la
// bonne forme, et seul le juge le voit. Mais les jeux croient ce qu'ils reçoivent : un nombre bien trop grand, ou un tour fini sans
// coup, bloquerait l'adversaire.
import { isDeepStrictEqual } from 'node:util';
import { lengthOf } from '../core/text.mjs';
import { opponentOf } from './duel.mjs';
import rules from '../resources/messages.json' with { type: 'json' };

/** Les messages sont presque plats. Seuls les noms des actions sont des textes. */
const MAX_DEPTH = 6, MAX_TEXT = 40;
/** Les jeux prendraient certains textes pour des nombres. */
const NUMBER_TEXT = /^\s*[+-]?(\.?\d+(\.\d*)?(e[+-]?\d+)?|0[xob][0-9a-f]+|Infinity)\s*$/i;

export class InvalidMessageError extends Error {}

function isSafe(value, largest, depth = 0) {
	if (typeof value === 'number') return Math.abs(value) <= largest;
	if (typeof value === 'string') return lengthOf(value) <= MAX_TEXT && !NUMBER_TEXT.test(value);
	if (value === null || typeof value !== 'object') return true;
	return depth < MAX_DEPTH && Object.values(value).every(one => isSafe(one, largest, depth + 1));
}
const areAll = (values, isValid) => Object.values(values).every(value => (
	value !== null && typeof value === 'object' ? areAll(value, isValid) : isValid(value)
));
/** `type` : « 0..5 » pour un entier, « [0..5] » pour une liste ou un objet de tels nombres, ou « any ». */
function isField(type, value, largest) {
	if (type === 'any') return isSafe(value, largest);
	const [, isList, min, max] = /^(\[?)(-?\d+)\.\.(-?\d+)\]?$/.exec(type);
	const isInside = number => Number.isInteger(number) && number >= Number(min) && number <= Number(max);
	if (!isList) return isInside(value);
	return value !== null && typeof value === 'object' && isSafe(value, largest) && areAll(value, one => typeof one === 'boolean' || isInside(one));
}
/** `number` : seule action permise, null pour toutes sauf la première. */
function isAction({ actions, largest }, data, number = null) {
	if (!Array.isArray(data) || typeof data[0] !== 'string' || !Number.isInteger(data[1])) return false;
	const fields = actions[data[1]];
	const isExpected = number === null ? data[1] !== 0 : data[1] === number;
	return isExpected && fields !== undefined && data.length === fields.length + 2 && isSafe(data[0], 0)
		&& fields.every((type, i) => isField(type, data[i + 2], largest));
}
/** Le premier joueur ne fait que transmettre ce que le juge a tiré. */
function isStart(duel, data, seeds) {
	return duel.start === null || isDeepStrictEqual(JSON.parse(duel.start), { data, seeds });
}

/** `items` : ce que le joueur de cette place a fait d'un coup. Lance InvalidMessageError. */
export function checkItems(duel, seat, items) {
	const game = rules[duel.gameId];
	if (!game) throw new InvalidMessageError('Ce jeu ne se joue pas en ligne');
	let isTheirTurn = duel.turn === seat, isEnding = false;
	const isValid = item => {
		switch (Array.isArray(item) && item[0]) {
			case 'init':
				return seat === 1 && item.length === 3 && !isEnding && isAction(game, item[1], 0) && isSafe(item[2], game.largest)
					&& isStart(duel, item[1], item[2]);
			case 'set': return isTheirTurn && !isEnding && isDeepStrictEqual(item, ['set', 'turn', opponentOf(seat)]);
			case 'data':
				return item.length === 3 && item[2] === (isEnding ? true : null) && (isTheirTurn || Boolean(game.overlaps))
					&& (item[1] === null ? isEnding && Boolean(game.emptyTurns) : isAction(game, item[1]));
			case 'echo': return item.length === 1 && Boolean(game.overlaps) && !isEnding;
			default: return false;
		}
	};
	for (const item of items) {
		if (!isValid(item)) throw new InvalidMessageError('Élément non valide');
		if (isEnding) isTheirTurn = false;
		isEnding = item[0] === 'set';
	}
	if (isEnding) throw new InvalidMessageError('Un tour finit par un message');
}

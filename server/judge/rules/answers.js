/**
 * Réponses des règles d'un jeu à propos d'un coup. Toute autre réponse (false, null…) le refuse.
 *
 * Les règles sont celles des programmes d'origine, dont les noms sont illisibles (public/js/play/client/names.js).
 * Chacune fait ce que fait le programme quand son joueur clique, sans rien envoyer. Elle reçoit l'objet principal du
 * programme, les champs du message après son nom et son numéro, puis `classes` (le clip principal, qui porte les
 * classes et les constantes) et `waiting` (ce que ce joueur a envoyé hors de son tour, et que l'adversaire n'a pas
 * encore vu).
 *
 * Elle n'est appelée que si le programme attend son joueur, sauf si elle a la propriété `isAlwaysAsked`.
 */

/** Permis, et le tour passe. */
export const ENDS = "ends";
/** Permis, et le joueur rejoue. */
export const GOES_ON = "goes on";

/** Place de beaucoup d'objets des jeux. */
export const X = "((";
export const Y = ")(";

/** Plateau de la plupart des jeux : une liste de listes. */
const PLACES = ";AH0";

export const isWhole = (value, count) => Number.isInteger(value) && value >= 0 && value < count;

/** @return {unknown} null si l'indice envoyé par le joueur n'existe pas */
export const at = (list, index) => (Array.isArray(list) && isWhole(index, list.length) ? list[index] ?? null : null);

/** Dans certains jeux, le premier indice est la ligne. */
export const placeAt = (game, first, second) => at(at(game[PLACES], first), second);

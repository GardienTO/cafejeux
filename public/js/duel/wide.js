/** Agrandit un peu un jeu sans quitter la page : la feuille de style prend cette place aux noms et aux messages. */
import { keepChoice, readChoice } from './storage.js';

const WIDE = 'wide';
const KEY = 'duel:wide';

export function restoreWide(element) {
	element.classList.toggle(WIDE, readChoice(KEY));
}

export function toggleWide(element) {
	keepChoice(KEY, element.classList.toggle(WIDE));
	reveal(element);
}

/** Fait défiler la page juste ce qu'il faut quand un jeu agrandi sort de la fenêtre. */
export function reveal(element) {
	if (element.classList.contains(WIDE)) {
		element.querySelector('#gameZone').scrollIntoView({ block: 'nearest' });
	}
}

/**
 * Passe un jeu en plein écran. Tout reste dans la page, pour que les infobulles et les avis passent encore au-dessus :
 * la feuille de style déplace les parties grâce à une classe de <html>. Là où le navigateur refuse le plein écran,
 * comme sur téléphone, le jeu remplit la fenêtre.
 */
const LARGE = 'largeGame';
const GAMES = 'duel-table, duel-recording';

let listeners = null;

export function toggleFullScreen() {
	if (listeners === null) {
		enter();
	} else {
		leave();
	}
}

/** À appeler quand un jeu quitte la page : le suivant reprend le plein écran, mais aucune autre page. */
export function releaseFullScreen() {
	if (listeners !== null) {
		setTimeout(() => document.querySelector(GAMES) === null && leave());
	}
}

function enter() {
	const { documentElement } = document;
	const top = window.scrollY;
	listeners = new AbortController();
	const { signal } = listeners;
	// Le navigateur quitte le plein écran de lui-même : Échap, dialogue, autre onglet…
	document.addEventListener('fullscreenchange', () => document.fullscreenElement || leave(), { signal });
	// … sauf s'il l'avait refusé.
	document.addEventListener('keydown', ({ key }) => key === 'Escape' && leave(), { signal });
	// Le reste de la page est plus court entre-temps.
	signal.addEventListener('abort', () => window.scrollTo(0, top));
	documentElement.classList.add(LARGE);
	documentElement.requestFullscreen?.().catch(() => {});
}

function leave() {
	if (listeners === null) {
		return;
	}
	document.documentElement.classList.remove(LARGE);
	listeners.abort();
	listeners = null;
	if (document.fullscreenElement) {
		document.exitFullscreen().catch(() => {});
	}
}

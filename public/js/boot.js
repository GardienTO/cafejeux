/**
 * Branche le client d'origine sur la première page, déjà rendue par le serveur. Remplace js.App.main(), qui se
 * connecterait avec un fichier Flash (voir js/live/).
 */
(function () {
	'use strict';

	const RESTORE_TIMEOUT_MS = 3000;
	const root = document.documentElement;

	// Les scripts de la première page ont déjà tourné.
	document.querySelectorAll('script[id^="jsid-"]').forEach(script => script.removeAttribute('id'));

	// Début de l'adresse des images dans ctpl/.
	js.App.DATA = './';
	js.App.baseTitle = document.title;
	js.App.setTitle(null);

	js.BackForward.setBase(document.body.dataset.start);
	if (location.hash.length > 4) {
		// L'adresse nomme une autre page, ou un lien a été cliqué avant ce script : BackForward.init() la charge.
		const show = () => root.classList.remove('restoring');
		new MutationObserver(show).observe(document.getElementById('main'), { childList: true });
		setTimeout(show, RESTORE_TIMEOUT_MS);
	} else {
		// L'accueil du site a un nom vide.
		history.replaceState(null, '', '#');
		js.BackForward.add('');
	}
	js.BackForward.init();
})();

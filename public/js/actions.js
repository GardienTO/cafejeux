/** Ce qu'il faut au client d'origine en plus de son code, qui n'est pas fait pour être modifié. */
(function () {
	'use strict';

	const { js, Hash } = window;

	/**
	 * Demande une action au site. js.XmlHttp.get() ne fait qu'afficher des pages : n'importe quel site peut en donner le
	 * lien.
	 *
	 * @param {HTMLElement} [launcher] ce que le joueur a cliqué
	 */
	js.XmlHttp.act = function (url, launcher = null) {
		js.XmlHttp.lockButton = launcher;
		js.XmlHttp.postHash(url, new Hash());
		js.XmlHttp.lockButton = null;
	};

	/**
	 * Le client exécute les scripts de toute réponse, quel que soit son type, et l'adresse de la page choisit ce qu'il
	 * demande. Les autres réponses, comme les messages d'une partie, peuvent contenir n'importe quoi : il ne doit pas les
	 * voir.
	 */
	js.XMLHttpRequest = class extends js.XMLHttpRequest {
		get responseText() {
			const type = this.getResponseHeader('Content-Type');
			// Les modèles de ctpl/ n'ont pas de type.
			return type === null || type.startsWith('text/html') ? super.responseText : '';
		}
	};
})();

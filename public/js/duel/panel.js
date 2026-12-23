/** Commun à la page d'un duel et à celle d'un spectateur. Les classes sont celles d'origine. */
import { createClient } from '../play/client/index.js';
import { sanitize } from '../play/sanitize.js';
import { toggleFullScreen } from './full-screen.js';
import { restoreWide, reveal, toggleWide } from './wide.js';

const ALERT_MS = 60_000;

export class GamePanel {
	#root;
	#client = null;

	constructor(root) {
		this.#root = root;
	}

	client() {
		return this.#client;
	}

	showClient(settings) {
		this.#client = createClient(settings);
		this.#client.className = 'swf';
		this.fill('#gameZone', 'client');
		this.find('.gameClient').append(this.#client);
		reveal(this.#root);
	}

	restoreSize() {
		restoreWide(this.#root);
	}

	toggleWide() {
		toggleWide(this.#root);
		this.#focus();
	}

	toggleFullScreen() {
		toggleFullScreen();
		this.#focus();
	}

	/** Les touches sont pour le jeu, pas pour le bouton qui vient de servir. */
	#focus() {
		this.#client?.querySelector('canvas')?.focus({ preventScroll: true });
	}

	/** `first` : c'est le tour du joueur de gauche, null quand personne ne peut plus jouer. */
	showTurn(first) {
		this.table.classList.toggle('p1turn', first === true);
		this.table.classList.toggle('p2turn', first === false);
	}

	showColors(colors) {
		colors.forEach((color, i) => {
			if (color !== undefined) {
				const mark = this.find(`#p${i + 1}color`);
				mark.style.display = 'block';
				mark.style.backgroundColor = `#${color.toString(16).padStart(6, '0')}`;
			}
		});
	}

	showInfos(html) {
		this.find('#infos').replaceChildren(sanitize(html));
	}

	addMessage(html) {
		this.addLine('logMsg').append(sanitize(html));
	}

	showClocks(times) {
		times.forEach((ms, i) => {
			const seconds = Math.ceil(ms / 1000);
			const text = [Math.floor(seconds / 60), seconds % 60].map(n => String(n).padStart(2, '0')).join(':');
			const clock = this.find(`.chrono .field${i + 1}`);
			if (clock.textContent !== text) {
				clock.textContent = text;
				this.table.classList.toggle(`p${i + 1}timealert`, ms < ALERT_MS);
			}
		});
	}

	get table() {
		return this.find('table');
	}

	find(selector) {
		return this.#root.querySelector(selector);
	}

	fill(selector, template) {
		const { content } = this.find(`template[data-name=${template}]`);
		// Contrairement à cloneNode(), crée tout de suite des nœuds de ce document : les attributs onclick des liens
		// marchent.
		this.find(selector).replaceChildren(document.importNode(content, true));
	}

	addLine(className) {
		const history = this.find('#history');
		const line = document.createElement('div');
		line.className = className;
		history.append(line);
		history.scrollTop = history.scrollHeight;
		return line;
	}
}

/** <duel-recording> : page d'une partie regardée, en cours ou finie (templates/game/watch.html.twig). */
import { SPECTATOR } from '../play/bridge.js';
import { releaseFullScreen } from './full-screen.js';
import { GamePanel } from './panel.js';
import { server } from './server.js';
import { Spectator } from './spectator.js';

const POLL_MS = 1000;

const RESULTS = {
	left: (winner, loser) => `${loser} a quitté la partie : ${winner} remporte ce match !`,
	timeout: (winner, loser) => `${loser} n'a plus assez de temps : ${winner} remporte ce match !`,
	finished: winner => `${winner} remporte ce match !`,
};

class RecordingView extends GamePanel {
	#names;

	constructor(root, names) {
		super(root);
		this.#names = names;
	}

	showStart() {
		this.fill('#infosContainer', 'infos');
	}

	showResult({ reason, winner }) {
		let text = 'Match nul !';
		if (reason === 'cancelled') {
			text = 'La partie a été annulée.';
		} else if (reason === 'disputed') {
			text = "Les deux jeux n'étaient pas d'accord sur la fin de la partie : ce match ne compte pas.";
		} else if (winner !== null) {
			text = RESULTS[reason](this.#names[winner - 1], this.#names[2 - winner]);
		}
		this.addLine('logMsg chatSystem').textContent = text;
		this.fill('#backButton', 'over');
	}
}

class DuelRecording extends HTMLElement {
	#view = null;
	#spectator = null;
	#timer = null;
	#lastFrame = 0;

	connectedCallback() {
		const recording = JSON.parse(this.dataset.recording);
		this.#view = new RecordingView(this, recording.names);
		this.#spectator = new Spectator({ recording, server, view: this.#view });
		this.addEventListener('click', this);
		this.#view.restoreSize();
		this.#view.showClient({ ...recording, player: SPECTATOR, bridge: this.#spectator.bridge });
		this.#timer = setInterval(this.#poll, POLL_MS);
		this.#poll();
		this.#lastFrame = performance.now();
		requestAnimationFrame(this.#drawFrame);
	}

	disconnectedCallback() {
		clearInterval(this.#timer);
		this.#spectator = null;
		releaseFullScreen();
	}

	handleEvent(event) {
		const action = event.target.closest('[data-action]')?.dataset.action;
		if (action === undefined) {
			return;
		}
		event.preventDefault();
		if (action === 'skip') {
			this.#spectator.skip();
		} else if (action === 'wide') {
			this.#view.toggleWide();
		} else if (action === 'fullScreen') {
			this.#view.toggleFullScreen();
		}
	}

	#poll = async () => {
		if (!(await this.#spectator.poll())) {
			clearInterval(this.#timer);
		}
	};

	#drawFrame = now => {
		if (this.#spectator?.tick(now - this.#lastFrame)) {
			this.#lastFrame = now;
			requestAnimationFrame(this.#drawFrame);
		}
	};
}

customElements.define('duel-recording', DuelRecording);

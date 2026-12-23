/**
 * Partie regardée par un spectateur : rejoue les messages des deux joueurs. Son client voit la partie comme le second
 * joueur, et ne peut pas jouer.
 */
import { Bridge, SPECTATOR, WATCHED } from '../play/bridge.js';
import { Replay } from './replay.js';

const TIME_PER_PLAYER_MS = 300_000;

/** La dernière animation doit être finie avant l'écran de fin d'une partie interrompue. */
const INTERRUPTION_DELAY_MS = 3_000;
/** Pour les jeux qui ne montrent pas l'écran de fin d'eux-mêmes. */
const END_DELAY_MS = 20_000;

export class Spectator {
	end = null;
	winner = null;

	#recording;
	#server;
	#view;
	#bridge = new Bridge(this, { seat: SPECTATOR });
	/** Éléments : `[seat, item]` */
	#replay = new Replay(item => this.#apply(...item));
	#time = [TIME_PER_PLAYER_MS, TIME_PER_PLAYER_MS];
	#turnStartedAt = null;
	#polling = false;
	#over = false;
	#shown = false;

	constructor({ recording, server, view }) {
		this.#recording = recording;
		this.#server = server;
		this.#view = view;
	}

	get bridge() {
		return this.#bridge;
	}

	tick(elapsed) {
		this.#replay.tick(elapsed);
		if (this.end !== null && this.#replay.isEmpty) {
			const delay = this.end === 'finished' ? END_DELAY_MS : INTERRUPTION_DELAY_MS;
			if (!this.#over && this.#replay.idleTime > delay) {
				this.#stop();
			}
			this.#showResult();
		}
		return !this.#shown;
	}

	async poll() {
		if (this.#polling) {
			return true;
		}
		this.#polling = true;
		try {
			const { messages, state } = await this.#server.recording(this.#recording.id, this.#replay.received);
			messages.forEach(message => this.#add(message));
			this.winner = state.winner;
			// Un long enregistrement arrive en plusieurs parties.
			this.end = messages.length === 0 ? state.end : null;
		} catch (error) {
			if (error.isTemporary === false) {
				this.end = 'cancelled';
			}
			// Sinon le réseau est coupé : le prochain appel peut réussir.
		} finally {
			this.#polling = false;
		}
		return this.end === null;
	}

	skip() {
		this.#replay.skip();
	}

	get names() {
		return this.#recording.names;
	}

	client() {
		return this.#view.client();
	}

	start() {
		this.#replay.start();
		this.#view.showStart();
	}

	showTurn(player) {
		this.#view.showTurn(player === 0 ? null : player === WATCHED);
	}

	showColors(colors) {
		this.#view.showColors(sideFirst(colors));
	}

	showInfos(html) {
		this.#view.showInfos(html);
	}

	addMessage(html) {
		this.#view.addMessage(html);
	}

	over() {
		this.#over = true;
	}

	#add([seat, sentAt, [delay, items]]) {
		const list = [...items];
		if (list.some(([type, name]) => type === 'set' && name === 'turn')) {
			list.push(['clock', seat, sentAt]);
		} else if (list.some(([type]) => type === 'init')) {
			list.push(['clock', null, sentAt]);
		}
		this.#replay.add([delay, list.map(item => [seat, item])]);
	}

	#apply(seat, item) {
		if (item[0] === 'clock') {
			this.#passTime(item[1], item[2]);
		} else {
			this.#bridge.receive(item, seat);
		}
	}

	/** `seat` est le joueur qui vient de jouer, null au début. */
	#passTime(seat, now) {
		if (seat !== null && this.#turnStartedAt !== null) {
			this.#time[seat - 1] = Math.max(0, this.#time[seat - 1] - (now - this.#turnStartedAt));
		}
		this.#turnStartedAt = now;
		this.#view.showClocks(sideFirst(this.#time));
	}

	/** La partie n'est pas allée au bout ; son client n'a peut-être pas démarré. */
	#stop() {
		this.#over = true;
		if (this.client()?.isStarted) {
			this.#bridge.stop(this.winner, this.end === 'timeout');
		}
	}

	#showResult() {
		if (this.#over && !this.#shown) {
			this.#shown = true;
			this.#view.showTurn(null);
			this.#view.showResult({ reason: this.end, winner: this.winner });
		}
	}
}

function sideFirst([first, second]) {
	return [second, first];
}

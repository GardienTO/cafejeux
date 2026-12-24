/** Partie contre un autre ordinateur : relie le client du joueur, le serveur et la vue. */
import { Bridge } from '../play/bridge.js';
import { Outbox } from './outbox.js';
import { Replay } from './replay.js';

export class DuelGame {
	#duel;
	#server;
	#view;
	#bridge;
	#outbox;
	#replay;
	#polling = false;
	#isStarted = false;
	/** Le joueur sait que c'est son tour : il l'a vu, ou un son le lui a dit. */
	#isTold = false;
	#claimed = false;
	#state = null;
	#stateAt = 0;

	/** La vue joue le rôle de `document` : les tests la remplacent. */
	constructor({ duel, server, view }) {
		this.#duel = duel;
		this.#server = server;
		this.#view = view;
		this.#bridge = new Bridge(this, {
			seat: duel.seat,
			relay: item => this.#outbox.add(item),
			start: duel.start ? JSON.parse(duel.start) : null,
		});
		this.#replay = new Replay(item => this.#bridge.receive(item));
		this.#outbox = new Outbox(
			(position, payload) => server.send(duel.id, position, payload),
			() => this.#replay.measureDelay(),
		);
	}

	get bridge() {
		return this.#bridge;
	}

	get isRunning() {
		return !this.#claimed && !this.#state?.end;
	}

	tick(elapsed) {
		this.#replay.tick(elapsed);
		this.#showClocks();
	}

	/** À appeler chaque seconde, jusqu'à ce qu'elle rende false. */
	async poll() {
		if (this.#state?.end) {
			return false;
		}
		if (this.#polling) {
			return true;
		}
		this.#polling = true;
		try {
			const news = await this.#askForNews();
			if (news !== null) {
				this.#show(news);
			}
		} finally {
			this.#polling = false;
		}
		return !this.#state?.end;
	}

	/** Null quand le réseau est coupé. */
	async #askForNews() {
		try {
			return await this.#server.news(this.#duel.id, this.#replay.received);
		} catch (error) {
			// Le duel n'existe plus, ou le joueur s'est déconnecté dans un autre onglet.
			const isOver = error.isTemporary === false;
			return isOver ? { messages: [], state: { end: { reason: 'cancelled', winner: null } } } : null;
		}
	}

	#show({ messages, state }) {
		this.#state = state;
		this.#stateAt = Date.now();
		messages.forEach(message => this.#replay.add(message));
		this.#alert();
		this.#showClocks();
		if (state.end !== null) {
			this.#finish(state.end);
		}
	}

	leave() {
		this.#outbox.stop();
		if (this.isRunning) {
			this.#server.leave(this.#duel.id);
		}
	}

	get names() {
		return this.#duel.names;
	}

	client() {
		return this.#view.client();
	}

	start() {
		this.#isStarted = true;
		this.#replay.start();
		this.#view.showTurn(this.#bridge.turn === this.#duel.seat);
	}

	showTurn(player) {
		const mine = player === this.#duel.seat;
		this.#view.showTurn(player === 0 ? null : mine);
		if (mine && !this.#isTold) {
			this.#tellTurn();
		}
		this.#isTold = mine;
	}

	#tellTurn() {
		this.#isTold = true;
		if (this.#view.isHidden()) {
			this.#view.alertTurn();
		} else {
			this.#view.playSound('_MyTurn');
		}
	}

	showColors(colors) {
		this.#view.showColors(this.#ownFirst(colors));
	}

	showInfos(html) {
		this.#view.showInfos(html);
	}

	addMessage(html) {
		this.#view.addMessage(html);
	}

	/** Annoncée avant l'écran de fin : le gagnant peut fermer la page aussitôt. */
	win(player) {
		if (player === this.#duel.seat) {
			this.#claim(() => this.#server.claim(this.#duel.id, true));
		}
	}

	over() {
		this.#claim(() => this.#server.claim(this.#duel.id, false));
		this.#view.showOver();
	}

	fail() {
		this.#claim(() => this.#server.dispute(this.#duel.id));
		this.#view.showOver();
	}

	/** Prévient un joueur qui regarde ailleurs. Le coup lui-même est appliqué à son retour. */
	#alert() {
		if (this.#view.isHidden() && !this.#isTold && this.isRunning && this.#isTurnComing()) {
			this.#tellTurn();
		}
	}

	/**
	 * L'adversaire a passé le tour et cette page ne le montre pas encore. Ce que dit le serveur ne suffit pas : c'est
	 * encore le tour d'un joueur dont le coup est en route.
	 */
	#isTurnComing() {
		const { seat } = this.#duel;
		return this.#isStarted
			? this.#replay.some(([type, name, player]) => type === 'set' && name === 'turn' && player === seat)
			: this.#state.turn === seat;
	}

	/** @param {() => Promise} tell */
	async #claim(tell) {
		if (this.#claimed) {
			return;
		}
		this.#claimed = true;
		// L'adversaire a besoin du dernier coup pour voir la fin aussi, et un jeu peut ne l'envoyer que juste après cet
		// appel.
		await Promise.resolve();
		await this.#outbox.flush();
		for (let attempt = 0; attempt < 5; attempt++) {
			try {
				await tell();
				return;
			} catch (error) {
				if (error.isTemporary === false) {
					return;
				}
				await new Promise(resolve => setTimeout(resolve, 1000));
			}
		}
	}

	#finish({ reason, winner }) {
		this.#outbox.stop();
		if (!this.#claimed && winner !== null) {
			// Le serveur a arrêté la partie avant sa fin ; son client n'a peut-être pas encore démarré.
			this.#claimed = true;
			if (this.#view.client()?.isStarted) {
				this.#bridge.stop(winner);
			}
		}
		this.#view.showTurn(null);
		const won = winner === null ? null : winner === this.#duel.seat;
		this.#view.showResult({ reason, won });
		if (won && this.#state.isShort) {
			this.#view.showTooShort();
		}
	}

	#showClocks() {
		if (this.#state?.time === undefined) {
			return;
		}
		const { time, turn, started, end } = this.#state;
		const running = started && end === null && !this.#claimed;
		const elapsed = Date.now() - this.#stateAt;
		const left = time.map((ms, i) => (running && turn === i + 1 ? Math.max(0, ms - elapsed) : ms));
		this.#view.showClocks(this.#ownFirst(left));
	}

	#ownFirst([first, second]) {
		return this.#duel.seat === 1 ? [first, second] : [second, first];
	}
}

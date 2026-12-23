/**
 * Applique les messages de l'adversaire au rythme où ils ont été envoyés : le serveur les livre par paquets, alors que
 * les jeux attendent la fin des animations d'un coup avant le suivant. Le temps ne passe que si la page est affichée :
 * un joueur qui revient voit les coups l'un après l'autre.
 */

/** Au-delà, ce n'est plus une animation : l'adversaire réfléchissait. */
const MAX_DELAY_MS = 10_000;
const MAX_FRAME_MS = 250;

export class Replay {
	#apply;
	#queue = [];
	#received = 0;
	#ready = false;
	#time = 0;
	#lastExchange = 0;

	constructor(apply) {
		this.#apply = apply;
	}

	get received() {
		return this.#received;
	}

	add([delay, items]) {
		const isFirst = this.#received++ === 0;
		items.forEach((item, i) => {
			// Le premier message lance la partie : un client qui n'est pas prêt l'attend.
			const early = isFirst && item[0] !== 'data';
			this.#queue.push({ item, early, delay: i === 0 ? Math.min(delay, MAX_DELAY_MS) : 0 });
		});
		this.#applyDue();
	}

	get isEmpty() {
		return this.#queue.length === 0;
	}

	some(test) {
		return this.#queue.some(({ item }) => test(item));
	}

	get idleTime() {
		return this.#time - this.#lastExchange;
	}

	skip() {
		if (this.#queue.length > 0) {
			this.#lastExchange = -Infinity;
			this.#applyDue();
		}
	}

	start() {
		this.#ready = true;
		this.#lastExchange = this.#time;
	}

	tick(elapsed) {
		this.#time += Math.min(elapsed, MAX_FRAME_MS);
		this.#applyDue();
	}

	/** Rend le temps écoulé depuis le dernier échange, et en commence un nouveau. */
	measureDelay() {
		const delay = this.#time - this.#lastExchange;
		this.#lastExchange = this.#time;
		return delay;
	}

	#applyDue() {
		while (this.#queue.length > 0) {
			const { item, early, delay } = this.#queue[0];
			if (this.#ready ? this.#time - this.#lastExchange < delay : !early) {
				return;
			}
			this.#queue.shift();
			this.#lastExchange = this.#time;
			this.#apply(item);
		}
	}
}

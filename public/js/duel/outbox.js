/** Envoie les messages au serveur l'un après l'autre, et recommence après une erreur de réseau. */
const RETRY_MS = 1000;

export class Outbox {
	#post;
	#measureDelay;
	#items = null;
	#payloads = [];
	#position = 0;
	#sending = null;
	#stopped = false;

	/**
	 * `measureDelay()` rend le temps écoulé depuis le dernier échange : l'adversaire attend autant avant d'appliquer le
	 * message, pour que les deux parties restent au même pas.
	 */
	constructor(post, measureDelay) {
		this.#post = post;
		this.#measureDelay = measureDelay;
	}

	/** Ce qui est ajouté d'un coup, par la même action du jeu, fait un seul message. */
	add(item) {
		if (this.#items === null) {
			this.#items = [];
			queueMicrotask(() => this.#close());
		}
		this.#items.push(item);
	}

	async flush() {
		this.#close();
		await this.#sending;
	}

	stop() {
		this.#stopped = true;
	}

	#close() {
		if (this.#items !== null) {
			this.#payloads.push(JSON.stringify([Math.round(this.#measureDelay()), this.#items]));
			this.#items = null;
			this.#sending ??= this.#sendAll();
		}
	}

	async #sendAll() {
		while (this.#payloads.length > 0 && !this.#stopped) {
			try {
				await this.#post(this.#position, this.#payloads[0]);
				this.#payloads.shift();
				this.#position++;
			} catch (error) {
				if (error.isTemporary === false) {
					this.#stopped = true;
					return;
				}
				await new Promise(resolve => setTimeout(resolve, RETRY_MS));
			}
		}
		this.#sending = null;
	}
}

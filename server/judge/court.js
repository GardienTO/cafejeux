import { setImmediate as breathe } from 'node:timers/promises';
import { IllegalMoveError, Match, drawStart } from './match.js';
import { RULES } from './rules/index.js';

/** Parties gardées en mémoire, 4 Mo au plus chacune : les autres sont rejouées depuis leur premier message. */
const MAX_FILES = 40;
/** Un joueur a cinq minutes pour toute la partie, et tout son temps pour en voir la fin. */
const MAX_IDLE_MS = 15 * 60_000;
/** Un navigateur n'envoie jamais un coup refusé : après ce nombre, les suivants ne sont plus examinés. */
const MAX_REFUSALS = 5;
/** Parties rejouées depuis le début : seul un tricheur en demande plus. */
const MAX_REPLAYS = 20;

/** Réponses du juge : voir game/judge.mjs */
const ALLOWED = 'allowed';
const REFUSED = 'refused';
const UNKNOWN = 'unknown';

class File {
	match = null;
	messages = [];
	refusals = { 1: 0, 2: 0 };
	replays = 0;
	isLost = false;
	usedAt = 0;
	#last = Promise.resolve();

	queue(task) {
		const result = this.#last.then(task);
		this.#last = result.catch(() => {});
		return result;
	}

	forget() {
		this.match = null;
		this.messages = [];
	}

	isStartOf(messages) {
		return (
			this.messages.length <= messages.length &&
			this.messages.every(([seat, payload], i) => messages[i][0] === seat && messages[i][1] === payload)
		);
	}
}

export class Court {
	#files = new Map();
	#log;
	#now;

	/**
	 * @param {object} [options]
	 * @param {(text: string) => void} [options.log]
	 * @param {() => number} [options.now]
	 */
	constructor({ log = () => {}, now = Date.now } = {}) {
		this.#log = log;
		this.#now = now;
	}

	/**
	 * @param {{ game: number, options: boolean[] }} settings
	 * @return {Promise<{ data: unknown[], seeds: number[]|null }>}
	 */
	start({ game, options }) {
		return drawStart({ game, options });
	}

	/**
	 * Le site redonne tous les messages à chaque fois : le juge peut s'arrêter à tout moment, et personne ne peut lui
	 * faire croire qu'autre chose a été joué.
	 *
	 * @param {object} question
	 * @param {boolean[]} question.options
	 * @param {[1|2, string][]} question.messages voir docs/PROTOCOLE.md
	 * @return {Promise<{ verdict: string, result: 0|1|2|null }>}
	 */
	async rule({ duel, game, options, start, messages }) {
		if (RULES[game] === undefined) {
			return { verdict: UNKNOWN, result: null };
		}
		const file = this.#find(duel);
		const open = () => Match.open({ game, options, start: JSON.parse(start) });
		return file.queue(async () => {
			const verdict = await this.#answer(file, { duel, open, messages });
			return { verdict, result: verdict === ALLOWED ? readResult(file.match) : null };
		});
	}

	async #answer(file, { duel, open, messages }) {
		const [seat] = messages.at(-1);
		if (file.isLost) {
			return UNKNOWN;
		}
		if (file.refusals[seat] >= MAX_REFUSALS) {
			return REFUSED;
		}
		try {
			await this.#catchUp(file, open, messages);
		} catch (error) {
			return this.#lose(file, duel, error);
		}
		if (file.messages.length === messages.length) {
			// Le site n'avait pas pu garder ce message la première fois.
			return ALLOWED;
		}
		try {
			play(file, messages.at(-1));
			return ALLOWED;
		} catch (error) {
			if (!(error instanceof IllegalMoveError)) {
				return this.#lose(file, duel, error);
			}
			file.refusals[seat]++;
			this.#log(`Duel ${duel}, player ${seat}: refused. ${error.message.slice(0, 300)}`);
			if (file.match.isBroken) {
				file.forget();
			}
			return REFUSED;
		}
	}

	async #catchUp(file, open, messages) {
		if (!file.isStartOf(messages)) {
			file.forget();
		}
		if (file.match === null) {
			if (++file.replays > MAX_REPLAYS) {
				throw new Error('Partie rejouée trop de fois');
			}
			file.match = await open();
		}
		for (const message of messages.slice(file.messages.length, -1)) {
			play(file, message);
			// Une longue partie ne doit pas faire attendre les autres.
			await breathe();
		}
	}

	#lose(file, duel, error) {
		file.forget();
		file.isLost = true;
		this.#log(`Duel ${duel}: not judged any more. ${error.stack}`);
		return UNKNOWN;
	}

	#find(duel) {
		const file = this.#files.get(duel) ?? new File();
		// Les premières de la liste sont celles qui n'ont pas servi depuis le plus longtemps.
		this.#files.delete(duel);
		for (const [id, { usedAt }] of this.#files) {
			if (this.#files.size < MAX_FILES && this.#now() - usedAt < MAX_IDLE_MS) {
				break;
			}
			this.#files.delete(id);
		}
		file.usedAt = this.#now();
		this.#files.set(duel, file);
		return file;
	}
}

function play(file, [seat, payload]) {
	file.match.play(seat, JSON.parse(payload)[1]);
	file.messages.push([seat, payload]);
}

/** @return {0|1|2|null} place du gagnant, 0 pour un match nul, null tant que la partie continue */
function readResult({ winner }) {
	return winner === undefined ? null : (winner ?? 0);
}

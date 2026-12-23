// Le juge connaît les règles des jeux, contrairement au reste du serveur. Il tourne dans son propre fil : une partie longue à rejouer
// ne fait attendre personne. S'il se bloque, il est relancé et les parties continuent sans lui, réglées sur ce que disent les joueurs.
import { Worker } from 'node:worker_threads';

/** Une réponse prend quelques centièmes, ou quelques secondes s'il faut rejouer une longue partie. */
const TIMEOUT = 5_000;
const MAX_MEMORY_MB = 256;
const MAX_LOST = 1_000;

let worker = null, lastId = 0;
const waiting = new Map();
/** Duels qui ont bloqué le juge. */
const lost = new Set();

function stop(reason) {
	if (!worker) return;
	console.error('Le juge est relancé :', reason);
	worker.removeAllListeners();
	worker.on('error', () => {});
	worker.terminate();
	worker = null;
	for (const answer of waiting.values()) answer(null);
	waiting.clear();
}
function open() {
	worker = new Worker(new URL('../judge/worker.js', import.meta.url), { resourceLimits: { maxOldGenerationSizeMb: MAX_MEMORY_MB } });
	worker.on('message', ({ id, answer }) => waiting.get(id)?.(answer));
	worker.on('error', stop);
	worker.on('exit', code => stop(`arrêt ${code}`));
	worker.unref();
}
async function ask(action, question) {
	if (!worker) open();
	const id = ++lastId;
	let timer;
	try {
		return await new Promise(resolve => {
			waiting.set(id, resolve);
			timer = setTimeout(() => {
				if (question.duel) {
					if (lost.size >= MAX_LOST) lost.clear();
					lost.add(question.duel);
				}
				stop(`pas de réponse${question.duel ? ` au sujet du duel ${question.duel}` : ''}`);
			}, TIMEOUT);
			worker.postMessage({ id, action, question });
		});
	} finally {
		clearTimeout(timer);
		waiting.delete(id);
	}
}

/** Les tests remplacent ces fonctions. */
export const judge = {
	/** Tire le début d'une partie : objet JSON { data, seeds }, ou null sans réponse. */
	async start(gameId, options) {
		const start = await ask('start', { game: gameId, options });
		return start === null ? null : JSON.stringify(start);
	},
	/**
	 * Dit si le dernier message d'un duel est permis. `messages` : [place, message], dans l'ordre du serveur. `verdict` : « allowed »,
	 * « refused » quand le jeu de ce joueur ne l'aurait pas laissé faire, ou « unknown » quand le juge n'a pas pu suivre. `result` :
	 * place du gagnant, 0 pour un match nul, null tant que la partie continue.
	 */
	async rule(duel, messages) {
		const unknown = { verdict: 'unknown', result: null };
		if (duel.start === null || lost.has(duel.id)) return unknown;
		return await ask('rule', { duel: duel.id, game: duel.gameId, options: duel.options, start: duel.start, messages }) ?? unknown;
	},
};
export function stopJudge() {
	worker?.removeAllListeners('exit');
	return worker?.terminate();
}

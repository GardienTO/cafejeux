// Transmet les messages entre les joueurs et termine les duels. Sans tâche de fond : les limites de temps sont vérifiées quand un
// joueur demande des nouvelles.
import * as db from '../core/db.mjs';
import { SECOND, now } from '../core/clock.mjs';
import { addMessage, countPlayed, findDuel, historyOf, markDuelSeen, measureMessages, passTurn, saveClaim, saveOutcome, saveRuling, saveStart, startClock } from './duels.mjs';
import { judge } from './judge.mjs';
import { InvalidMessageError, checkItems } from './message-rules.mjs';
import { explainLevels, offerLetter } from './messages.mjs';
import { earnCaps, refundGame } from './purses.mjs';
import { POINTS_PER_GAME, POINTS_PER_VICTORY, addExperience, rate } from './scores.mjs';
import { setting } from './settings.mjs';

/** Les plus longs messages des jeux ont 3 000 caractères, et un joueur en envoie au plus 100. */
const MAX_PAYLOAD_BYTES = 15_000, MAX_MESSAGES = 1_000, MAX_TOTAL_LENGTH = 200_000;
/** L'écrire à chaque demande serait du gâchis. */
const SEEN_PRECISION = 5_000;
const GAMES_BEFORE_LETTER = 10;

const isVoid = ({ reason }) => reason === 'cancelled' || reason === 'disputed';

async function giveRewards(duel, outcome, isShort) {
	const { winner } = outcome;
	if (isVoid(outcome)) {
		for (const seat of [1, 2]) if (duel.paid[seat] !== null) await refundGame(duel.players[seat], duel.paid[seat]);
		return;
	}
	for (const seat of [1, 2]) {
		const playerId = duel.players[seat], won = winner === seat;
		if (isShort) {
			// Les niveaux et les lettres offrent aussi des caps.
			await addExperience(playerId, duel.gameId, 0);
			continue;
		}
		let caps = await addExperience(playerId, duel.gameId, won ? POINTS_PER_VICTORY : POINTS_PER_GAME);
		if (caps > 0) await explainLevels(playerId);
		if (won) await offerLetter('first_victory', playerId);
		if (await countPlayed(playerId) >= GAMES_BEFORE_LETTER) await offerLetter('ten_games', playerId);
		// Un joueur venu sans sucre ne gagne pas de caps.
		if (won && duel.paid[seat] !== null) caps += setting('victory_caps');
		await earnCaps(playerId, caps);
	}
	if (duel.kind === 'bar') await rate(duel.gameId, duel.players[1], duel.players[2], { 1: 1, 2: 0 }[winner] ?? 0.5);
}
async function end(duel, outcome) {
	const isShort = !isVoid(outcome) && duel.duration < setting('shortest_game') * SECOND;
	await db.transaction(async () => {
		// L'autre joueur a pu le terminer avant.
		if (await saveOutcome(duel.id, outcome, isShort)) await giveRewards(duel, outcome, isShort);
	});
	return await findDuel(duel.id) ?? duel;
}

/** Termine le duel s'il le faut, et rend son état. */
export async function updateDuel(duel) {
	const outcome = duel.outcome === null ? duel.verdict() : null;
	return outcome === null ? duel : end(duel, outcome);
}
/** Tire le début de la partie : le premier joueur le reçoit, et ne le choisit pas. */
export async function prepareDuel(duel) {
	const start = duel.start === null ? await judge.start(duel.gameId, duel.options) : null;
	if (start === null) return duel;
	await saveStart(duel.id, start);
	return await findDuel(duel.id) ?? duel;
}
/** Le joueur demande des nouvelles. */
export async function hear(duel, seat) {
	const updated = await updateDuel(duel);
	if (updated.outcome === null && now() - (duel.seenAt[seat] ?? 0) > SEEN_PRECISION) await markDuelSeen(duel.id, seat);
	return updated;
}

function readItems(payload) {
	if (Buffer.byteLength(payload) > MAX_PAYLOAD_BYTES) throw new InvalidMessageError('Trop long');
	let message;
	try { message = JSON.parse(payload); } catch { message = null; }
	if (!Array.isArray(message) || message.length !== 2 || !Number.isInteger(message[0]) || !Array.isArray(message[1])) {
		throw new InvalidMessageError('Message non valide');
	}
	return message[1];
}
/**
 * Un message est `[delay, items]` (docs/PROTOCOLE.md) ; seuls les éléments du chrono comptent ici. Le navigateur renvoie ce qui est
 * resté sans réponse. Lance InvalidMessageError.
 */
export async function relay(duel, seat, position, payload) {
	const items = readItems(payload);
	const { count, length } = await measureMessages(duel.id, seat);
	if (position < count) return;
	if (position > count || count >= MAX_MESSAGES || length + payload.length > MAX_TOTAL_LENGTH) throw new InvalidMessageError('Message inattendu');
	checkItems(duel, seat, items);
	// Avant la transaction : les autres demandes ne doivent pas attendre le juge.
	const ruling = await judge.rule(duel, [...await historyOf(duel.id), [seat, payload]]);
	if (ruling.verdict === 'refused') throw new InvalidMessageError('Coup interdit par les règles');
	// L'adversaire ne doit pas voir le message avant que le tour passe.
	await db.transaction(async () => {
		if (!await addMessage(duel.id, seat, position, payload)) return;
		await saveRuling(duel.id, ruling);
		const types = items.map(item => item[0]);
		if (types.includes('init')) await startClock(duel.id);
		if (types.includes('set')) await passTurn(duel.id, seat);
	});
}
export async function claim(duel, seat, won) {
	await saveClaim(duel.id, seat, won);
	await updateDuel(await findDuel(duel.id) ?? duel);
}
const canStop = (duel, seat) => duel.outcome === null && duel.claims[seat] === null;
/** Le jeu de ce joueur ne marche plus. */
export async function dispute(duel, seat) {
	if (canStop(duel, seat)) await end(duel, duel.dispute(seat));
}
export async function leaveDuel(duel, seat) {
	if (canStop(duel, seat)) await end(duel, duel.withdrawal(seat));
}
/** Sans gagnant : les joueurs récupèrent leur sucre. */
export async function cancelDuel(duel) {
	if (duel.outcome === null) await end(duel, { reason: 'cancelled', winner: null });
}

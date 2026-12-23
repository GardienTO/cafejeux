// Sucres, caps et lettres donnés par les administrateurs, à un joueur ou à plusieurs.
import * as db from '../core/db.mjs';
import { DAY, now } from '../core/clock.mjs';
import { announce, notify } from './messages.mjs';
import { onlineSince } from './players.mjs';
import { adjust } from './purses.mjs';

export const MAX_AMOUNT = 100_000;
export const AUDIENCES = {
	online: { label: 'Les joueurs en ligne', since: onlineSince },
	week: { label: 'Les joueurs venus depuis 7 jours', since: () => now() - 7 * DAY },
	month: { label: 'Les joueurs venus depuis 30 jours', since: () => now() - 30 * DAY },
	all: { label: 'Tous les joueurs', since: () => 0 },
};
export const playersOf = audience => db.column('SELECT id FROM player WHERE seen_at >= :since ORDER BY number', { since: AUDIENCES[audience].since() });

/** `reason` : texte de la lettre jointe, null pour ne pas en envoyer. Faux quand le joueur ne peut pas l'avoir. */
export const give = (playerId, currency, amount, reason) => db.transaction(async () => {
	if (!await adjust(playerId, currency, amount)) return false;
	if (reason !== null) await notify('present', playerId, null, { currency, amount, reason });
	return true;
});
/** Rend le nombre de joueurs servis. */
export const giveToAll = (audience, currency, amount, reason) => db.transaction(async () => {
	let count = 0;
	for (const id of await playersOf(audience)) if (await give(id, currency, amount, reason)) count++;
	return count;
});
export const writeToAll = (audience, subject, text) => db.transaction(async () => {
	const ids = await playersOf(audience);
	for (const id of ids) await announce(id, subject, text);
	return ids.length;
});

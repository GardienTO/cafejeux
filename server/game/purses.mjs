// Sucres et caps. Chaque paiement est une seule requête conditionnelle : personne ne dépense deux fois le même sucre.
import * as db from '../core/db.mjs';
import { DAY, now, today } from '../core/clock.mjs';
import { notify } from './messages.mjs';
import { setting } from './settings.mjs';

export const CURRENCIES = { brown: 'sucre(s) roux', white: 'sucre(s) blanc(s) du jour', caps: 'caps' };

/** { freeSugar : blanc, reçu chaque jour et perdu le lendemain ; boughtSugar : roux, gardé ; caps ; hasSugar } */
export async function findPurse(playerId) {
	const line = await db.row(
		`SELECT player.bought_sugar, player.caps, daily_drink.free_sugar FROM player
		 LEFT JOIN daily_drink ON daily_drink.player_id = player.id AND daily_drink.day = :day WHERE player.id = :playerId`,
		{ playerId, day: today() },
	);
	const freeSugar = line?.free_sugar ?? 0, boughtSugar = line?.bought_sugar ?? 0;
	return { freeSugar, boughtSugar, caps: line?.caps ?? 0, hasSugar: freeSugar + boughtSugar > 0 };
}

/** Le sucre blanc d'abord. Rend « free » ou « bought », null quand le joueur n'en a plus. */
export async function payGame(playerId) {
	const paid = await db.run(
		'UPDATE daily_drink SET free_sugar = free_sugar - 1 WHERE player_id = :playerId AND day = :day AND free_sugar > 0',
		{ playerId, day: today() },
	);
	if (paid > 0) return 'free';
	return await spendSugar(playerId, 1) ? 'bought' : null;
}
export const refundGame = (playerId, sugar) => sugar === 'bought' ? earnSugar(playerId, 1) : db.run(
	'UPDATE daily_drink SET free_sugar = free_sugar + 1 WHERE player_id = :playerId AND day = :day', { playerId, day: today() },
);

const spend = column => async (playerId, amount) => await db.run(
	`UPDATE player SET ${column} = ${column} - :amount WHERE id = :playerId AND ${column} >= :amount`, { playerId, amount },
) > 0;
const earn = column => (playerId, amount) => db.run(
	`UPDATE player SET ${column} = ${column} + :amount WHERE id = :playerId`, { playerId, amount },
);
/** Sucre roux seulement : le blanc ne paie que des parties. */
export const spendSugar = spend('bought_sugar');
export const earnSugar = earn('bought_sugar');
export const spendCaps = spend('caps');
export const earnCaps = earn('caps');

/**
 * Rien ne descend sous zéro. `amount` est négatif pour retirer. Faux quand le joueur ne peut pas l'avoir : les sucres blancs
 * viennent avec la boisson du jour.
 */
export async function adjust(playerId, currency, amount) {
	const [table, column, condition] = {
		brown: ['player', 'bought_sugar', 'id = :playerId'],
		caps: ['player', 'caps', 'id = :playerId'],
		white: ['daily_drink', 'free_sugar', 'player_id = :playerId AND day = :day'],
	}[currency];
	return await db.run(
		`UPDATE ${table} SET ${column} = GREATEST(0, ${column} + :amount) WHERE ${condition}`, { playerId, amount, day: today() },
	) > 0;
}

export const hadDailyRound = async playerId => await db.count(
	'SELECT COUNT(*) FROM player WHERE id = :playerId AND last_round_day = :day', { playerId, day: today() },
) > 0;
export const forgetDailyRound = playerId => db.run('UPDATE player SET last_round_day = NULL WHERE id = :playerId', { playerId });

/**
 * Tournée du jour, à la place des packs vendus par le site d'origine. Le parrain du joueur en reçoit une part. Faux si le joueur
 * l'a déjà eue.
 */
export function takeRound(player) {
	const amount = setting('daily_round');
	return db.transaction(async () => {
		const taken = amount > 0 && await db.run(
			`UPDATE player SET bought_sugar = bought_sugar + :amount, last_round_day = :day
			 WHERE id = :id AND (last_round_day IS NULL OR last_round_day <> :day)`,
			{ id: player.id, amount, day: today() },
		) > 0;
		if (taken && player.sponsorId !== null) {
			const part = Math.floor(amount * setting('sponsor_percentage') / 100);
			await earnSugar(player.sponsorId, part);
			await db.run('UPDATE player SET sponsor_sugar = sponsor_sugar + :part WHERE id = :id', { id: player.id, part });
		}
		return taken;
	});
}

/** Date à partir de laquelle ce joueur peut offrir du sucre ; null s'il le peut déjà. */
export function giftsFrom(player) {
	const date = player.createdAt + setting('gift_days') * DAY;
	return date > now() ? date : null;
}
/** Faux si le joueur n'a pas assez de sucres roux. */
export const offerSugar = (from, to, amount) => db.transaction(async () => {
	if (amount < 1 || !await spendSugar(from.id, amount)) return false;
	await earnSugar(to.id, amount);
	await notify('gift', to.id, from.id, { amount });
	return true;
});

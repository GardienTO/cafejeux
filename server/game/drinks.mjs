// La boisson choisie chaque jour, servie avec les sucres blancs.
import * as db from '../core/db.mjs';
import { today } from '../core/clock.mjs';
import { setting } from './settings.mjs';
import list from '../resources/drinks.json' with { type: 'json' };

/** À partir de cet id, les boissons sont servies froides. */
const FIRST_COLD_ID = 11;
export const DRINKS = new Map(list.map(drink => [drink.id, { ...drink, isCold: drink.id >= FIRST_COLD_ID }]));

export async function drinkOfDay(playerId) {
	const id = await db.value('SELECT drink_id FROM daily_drink WHERE player_id = :playerId AND day = :day', { playerId, day: today() });
	return DRINKS.get(id) ?? null;
}
export const countDays = playerId => db.count('SELECT COUNT(*) FROM daily_drink WHERE player_id = :playerId', { playerId });
/** Le premier choix l'emporte. */
export const chooseDrink = (playerId, drink) => db.run(
	`INSERT INTO daily_drink (player_id, day, drink_id, free_sugar) VALUES (:playerId, :day, :drink, :sugar) ON CONFLICT DO NOTHING`,
	{ playerId, day: today(), drink: drink.id, sugar: setting('white_sugars') },
);
export const replaceDrink = (playerId, drink) => db.run(
	'UPDATE daily_drink SET drink_id = :drink WHERE player_id = :playerId AND day = :day', { playerId, day: today(), drink: drink.id },
);

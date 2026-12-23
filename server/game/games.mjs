// Les jeux, et leurs options achetées à la boutique.
import { findPlayers } from './players.mjs';
import { gameOptionsOf } from './shop.mjs';
import list from '../resources/games.json' with { type: 'json' };

/** `id` : numéro connu de public/js/play/games.js. `hint` : quoi faire à son tour, pour les jeux qui ne le disent pas. */
export const GAMES = new Map(list.map(game => [game.id, game]));
export const releasedGames = list.filter(game => game.released);
/** Jamais sortis. */
export const prototypes = list.filter(game => !game.released);

/** Une option sert quand tous les joueurs l'ont achetée et activée. Contre un robot, celles du joueur suffisent. */
export async function sharedOptions(gameId, players) {
	const options = GAMES.get(gameId)?.options ?? [];
	if (options.length === 0) return [];
	const enabled = await Promise.all(players.map(async player => (
		(await gameOptionsOf(player.id)).filter(key => !player.disabledOptions.includes(key))
	)));
	return options.map(option => enabled.every(keys => keys.includes(option.key)));
}
export const optionsOfPlayers = async (gameId, ids) => sharedOptions(gameId, Object.values(await findPlayers(ids)));

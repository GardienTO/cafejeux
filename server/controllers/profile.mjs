// Page d'un joueur : scores, parties, meubles et cadeaux.
import { local, now, shortDate } from '../core/clock.mjs';
import { found } from '../core/http.mjs';
import { areSeparated, contactKind } from '../game/contacts.mjs';
import { drinkOfDay } from '../game/drinks.mjs';
import { MESSAGES_KEPT_FOR, duelsOfPlayer, friendlyTallies, tableTallies } from '../game/duels.mjs';
import { opponentOf } from '../game/duel.mjs';
import { findFurniture, furnitureOf, takeBack } from '../game/furniture.mjs';
import { GAMES, releasedGames } from '../game/games.mjs';
import { isBusy } from '../game/matchmaker.mjs';
import { findByNumber, findPlayers } from '../game/players.mjs';
import { findPurse, giftsFrom, offerSugar } from '../game/purses.mjs';
import { SCORES_PER_PAGE, scoresOf } from '../game/scores.mjs';
import { furnitureItem } from '../game/shop.mjs';
import { findTable, tablesOf } from '../game/tables.mjs';

const GAMES_SHOWN = 50, GAMES_EXPORTED = 1000;
const MODES = { friendly: ['friendly', 'friendly'], group: ['group', 'table'] };

const find = async req => found(await findByNumber(req.params.number));

export async function show(req, res) {
	const player = await find(req), tables = await tablesOf(player.id);
	const tableScores = {};
	for (const table of tables) {
		const tally = (await tableTallies(table.id, table.rankingSince)).find(({ playerId }) => playerId === player.id);
		tableScores[table.id] = tally?.points ?? null;
	}
	const contact = await contactKind(req.player.id, player.id);
	res.page('profile/show', {
		player,
		mine: player.id === req.player.id,
		drink: await drinkOfDay(player.id),
		games: releasedGames,
		scores: await scoresOf(player.id),
		per_page: SCORES_PER_PAGE,
		friendly: await friendlyTallies(player.id),
		tables,
		table_scores: tableScores,
		busy: await isBusy(player.id),
		contact,
		blocked: contact === 'blocked',
	});
}
export async function tip(req, res) {
	const player = await find(req);
	res.page('profile/tip', { player, drink: await drinkOfDay(player.id), tables: await tablesOf(player.id) });
}

/** `kind` : null pour toutes ses parties. */
async function listGames(player, kind, limit) {
	const duels = await duelsOfPlayer(player.id, kind, limit);
	const players = await findPlayers(duels.flatMap(duel => Object.values(duel.players)));
	return duels.map(duel => {
		const seat = duel.seatOf(player.id), { winner } = duel.outcome;
		return {
			id: duel.id,
			kind: duel.kind,
			game: GAMES.get(duel.gameId),
			opponent: players[duel.players[opponentOf(seat)]],
			won: winner === null ? null : winner === seat,
			ended_at: duel.endedAt,
			duration: duel.endedAt - duel.createdAt,
			recorded: duel.createdAt > now() - MESSAGES_KEPT_FOR,
		};
	});
}
export async function barHistory(req, res) {
	const player = await find(req);
	res.page('profile/history', { player, mode: null, rows: await listGames(player, 'bar', GAMES_SHOWN) });
}
export async function history(req, res) {
	const [mode, kind] = MODES[req.query.text('mode')] ?? ['default', 'bar'];
	res.page('profile/history', { player: req.player, mode, rows: await listGames(req.player, kind, GAMES_SHOWN) });
}
/** Un tableur lirait « =… » comme une formule. */
const csvField = value => {
	const text = /^[=+\-@\t\r]/.test(value) ? `'${value}` : String(value);
	return /[;"\s]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
};
export async function historyCsv(req, res) {
	const lines = (await listGames(req.player, null, GAMES_EXPORTED)).map(row => [
		new Date(local(row.ended_at).wall).toISOString().slice(0, 19).replace('T', ' '),
		row.kind,
		row.game.name,
		row.opponent.displayName,
		row.won === null ? 'nul' : row.won ? 'victoire' : 'defaite',
		Math.floor(row.duration / 1000),
	]);
	const text = [['date', 'type', 'jeu', 'adversaire', 'resultat', 'duree'], ...lines].map(line => `${line.map(csvField).join(';')}\n`).join('');
	res.type('text/csv').attachment('cafejeux.csv').send(`\uFEFF${text}`);
}

export async function furniture(req, res) {
	const player = await find(req);
	const rows = await Promise.all((await furnitureOf(player.id)).map(async piece => ({
		id: piece.id, item: furnitureItem(piece.model), table: piece.tableId === null ? null : await findTable(piece.tableId),
	})));
	res.page('profile/furniture', { player, mine: player.id === req.player.id, rows });
}
export async function takeFurniture(req, res) {
	const piece = await findFurniture(req.query.integer('id'));
	if (piece?.playerId === req.player.id) await takeBack(piece);
	res.load(`user/${req.player.number}/furnitures`);
}

export async function gift(req, res) {
	const player = await find(req);
	res.page('profile/gift', { player, purse: await findPurse(req.player.id), gifts_from: giftsFrom(req.player) });
}
export async function giveSugar(req, res) {
	const to = await find(req), amount = req.form.integer('qty');
	if (to.id === req.player.id) return res.errors('Vous essayez de faire quoi là exactement ?');
	const start = giftsFrom(req.player);
	if (start !== null) return res.errors(`Votre compte est trop récent : vous pourrez offrir du sucre à partir de cette date : ${shortDate(start)}.`);
	if (await areSeparated(req.player.id, to.id)) return res.errors('Ce joueur ne peut pas recevoir vos cadeaux.');
	if (!await offerSugar(req.player, to, amount)) return res.errors("Vous n'avez pas assez de sucre.");
	res.page('profile/gift_done', { amount, purse: await findPurse(req.player.id) });
}

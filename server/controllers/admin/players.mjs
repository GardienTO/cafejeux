// Joueurs : recherche, fiche, sanctions, réserve et articles.
import { DAY, HOUR, now } from '../../core/clock.mjs';
import { transaction } from '../../core/db.mjs';
import { found } from '../../core/http.mjs';
import { duelsOfPlayer, findUnfinished } from '../../game/duels.mjs';
import { deleteFurniture, findFurniture, furnitureOf, takeBack, takeBackAll } from '../../game/furniture.mjs';
import { GAMES, releasedGames } from '../../game/games.mjs';
import { MAX_AMOUNT, give } from '../../game/gifts.mjs';
import { announce } from '../../game/messages.mjs';
import {
	FOREVER, deletePlayer, findByNumber, findPlayer, findPlayers, saveBan, saveModerator, saveMute, saveProfile, saveStaffNote,
} from '../../game/players.mjs';
import { CURRENCIES, findPurse, forgetDailyRound, hadDailyRound } from '../../game/purses.mjs';
import { leaveDuel } from '../../game/referee.mjs';
import { saveScore as replaceScore, scoresOf } from '../../game/scores.mjs';
import { SHELVES, findItem, furnitureItem, itemsOf, itemsOfType, offerItem, removeItem as removeOwned } from '../../game/shop.mjs';
import { isAdministrator, log, logEntriesAbout } from '../../game/staff.mjs';
import { FILTERS, PLAYERS_PER_PAGE, SORTS, browsePlayers, countPlayers } from '../../game/statistics.mjs';
import { deleteTable, tablesOf } from '../../game/tables.mjs';
import { inputOf, showPanel } from './panel.mjs';

const MAX_NOTE = 5_000, MAX_LETTER = 10_000, MAX_SCORE = 1_000_000, DUELS_SHOWN = 10;
const GIVEN_SHELVES = ['Color', 'Drink', 'GameOption', 'Furniture'];

const find = async req => found(await findByNumber(req.params.number));
const labels = choices => Object.fromEntries(Object.entries(choices).map(([key, { label }]) => [key, label]));

/** Formulaire, ou adresse comme admin/players?q=ali;sort=name;filter=all;page=2 */
export async function list(req, res) {
	const input = inputOf(req), text = input.text('q', 64);
	const filter = Object.hasOwn(FILTERS, input.text('filter')) ? input.text('filter') : 'all';
	const sort = Object.hasOwn(SORTS, input.text('sort')) ? input.text('sort') : 'seen';
	const count = await countPlayers(text, filter), pages = Math.max(1, Math.ceil(count / PLAYERS_PER_PAGE)), page = input.page(pages);
	await showPanel(req, res, 'players', {
		players: await browsePlayers(text, filter, sort, page),
		count, text, filter, filters: labels(FILTERS), sort, sorts: labels(SORTS), page, pages,
	});
}

export async function show(req, res, notes) {
	const player = await find(req), duels = await duelsOfPlayer(player.id, null, DUELS_SHOWN);
	await showPanel(req, res, 'player', {
		player,
		sponsor: player.sponsorId && await findPlayer(player.sponsorId),
		purse: await findPurse(player.id),
		had_round: await hadDailyRound(player.id),
		currencies: CURRENCIES,
		items: await itemsOf(player.id),
		furniture: (await furnitureOf(player.id)).map(({ id, model, tableId }) => ({ id, item: furnitureItem(model), placed: tableId !== null })),
		shelves: GIVEN_SHELVES.map(type => ({ name: SHELVES[type].label, items: itemsOfType(type) })),
		games: releasedGames,
		game_names: new Map(releasedGames.map(game => [game.id, game.name])),
		scores: Object.entries(await scoresOf(player.id)).map(([id, score]) => ({ game: GAMES.get(Number(id)), score })),
		tables: await tablesOf(player.id),
		duels,
		opponents: await findPlayers(duels.flatMap(duel => Object.values(duel.players))),
		entries: await logEntriesAbout(player.id),
	}, notes);
}
async function finish(req, res, player, summary) {
	await log(req.player, summary, player);
	await show(req, res, { done: "C'est fait." });
}
const refuse = (req, res) => show(req, res, { error: 'Impossible : ce joueur est administrateur.' });
const because = reason => reason === '' ? '' : ` : ${reason}`;

/** L'adversaire gagne. */
async function leaveGame(player) {
	const duel = await findUnfinished(player.id);
	if (duel) await leaveDuel(duel, duel.seatOf(player.id));
}
export async function ban(req, res) {
	const player = await find(req), days = req.form.integer('days'), reason = req.form.text('reason');
	if (isAdministrator(player)) return refuse(req, res);
	await saveBan(player.id, days === 0 ? FOREVER : now() + days * DAY, reason);
	await leaveGame(player);
	await finish(req, res, player, `a suspendu le compte ${days === 0 ? 'sans limite' : `pour ${days} jour(s)`}${because(reason)}`);
}
export async function unban(req, res) {
	const player = await find(req);
	await saveBan(player.id, 0, '');
	await finish(req, res, player, 'a levé la suspension');
}
export async function mute(req, res) {
	const player = await find(req), hours = req.form.integer('hours');
	if (isAdministrator(player)) return refuse(req, res);
	await saveMute(player.id, hours === 0 ? 0 : now() + hours * HOUR);
	await finish(req, res, player, hours === 0 ? 'a rendu la parole' : `a retiré la parole pour ${hours} heure(s)`);
}
export async function changeModerator(req, res) {
	const player = await find(req);
	await saveModerator(player.id, !player.isModerator);
	await finish(req, res, player, player.isModerator ? 'a retiré le rôle de modérateur' : 'a donné le rôle de modérateur');
}
export async function write(req, res) {
	const player = await find(req), text = req.form.text('text', MAX_LETTER);
	if (text === '') return show(req, res, { error: 'La lettre est vide.' });
	await announce(player.id, req.form.text('subject', 60), text);
	await finish(req, res, player, 'a envoyé une lettre du café');
}
export async function saveNote(req, res) {
	const player = await find(req);
	await saveStaffNote(player.id, req.form.text('note', MAX_NOTE));
	await finish(req, res, player, 'a modifié la note des administrateurs');
}
export async function clearCity(req, res) {
	const player = await find(req);
	await saveProfile(player.id, player.birthday, '');
	await finish(req, res, player, `a effacé la ville « ${player.city} »`);
}
/** Le nom du joueur doit être retapé. */
export async function remove(req, res) {
	const player = await find(req);
	if (isAdministrator(player)) return refuse(req, res);
	if (req.form.text('name', 64) !== player.displayName) {
		return show(req, res, { error: "Le compte n'a pas été supprimé : le nom ne correspond pas." });
	}
	await transaction(async () => {
		await leaveGame(player);
		for (const table of await tablesOf(player.id)) {
			if (table.ownerId === player.id) await deleteTable(table.id);
			else await takeBackAll(table.id, player.id);
		}
		await deletePlayer(player.id);
		await log(req.player, 'a supprimé le compte', player);
	});
	res.load('admin/players');
}

export async function changePurse(req, res) {
	const { form } = req, player = await find(req), currency = form.text('currency');
	found(Object.hasOwn(CURRENCIES, currency));
	const amount = Math.min(form.integer('amount'), MAX_AMOUNT), isGift = form.text('way') !== 'take', reason = form.text('reason');
	if (amount === 0) return show(req, res, { error: 'Indiquez une quantité.' });
	if (!await give(player.id, currency, isGift ? amount : -amount, isGift && form.has('letter') ? reason : null)) {
		return show(req, res, {
			error: "Les sucres blancs sont servis avec la boisson du jour, que ce joueur n'a pas encore choisie.",
		});
	}
	await finish(req, res, player, `${isGift ? 'a donné' : 'a retiré'} ${amount} ${CURRENCIES[currency]}${because(reason)}`);
}
export async function renewRound(req, res) {
	const player = await find(req);
	await forgetDailyRound(player.id);
	await finish(req, res, player, 'a offert une nouvelle tournée du patron');
}
export async function giveItem(req, res) {
	const player = await find(req), item = found(findItem(req.form.integer('item')));
	if (!await offerItem(player.id, item)) return show(req, res, { error: 'Ce joueur possède déjà cet article.' });
	await finish(req, res, player, `a donné l'article « ${item.name} »`);
}
export async function removeItem(req, res) {
	const player = await find(req), item = found(findItem(req.params.id));
	await removeOwned(player.id, item);
	await finish(req, res, player, `a retiré l'article « ${item.name} »`);
}
export async function removeFurniture(req, res) {
	const player = await find(req), piece = await findFurniture(req.params.id);
	found(piece?.playerId === player.id);
	await takeBack(piece);
	await deleteFurniture(piece.id);
	await finish(req, res, player, `a retiré le meuble « ${furnitureItem(piece.model)?.name} »`);
}
export async function saveScore(req, res) {
	const { form } = req, player = await find(req), game = found(GAMES.get(form.integer('game')));
	const experience = Math.min(form.integer('experience'), MAX_SCORE);
	const rating = form.text('rating') === '' ? null : Math.min(form.integer('rating'), MAX_SCORE);
	await replaceScore(player.id, game.id, experience, rating);
	const rank = rating === null ? 'non classé' : `${rating} points au classement`;
	await finish(req, res, player, `a changé le score à ${game.name} : ${experience} XP, ${rank}`);
}

// Défis.
import { found } from '../core/http.mjs';
import {
	acceptChallenge, cancelChallenge, challengeProblem, commonTables, isAvailable, receivedChallenge, receivedChallenges, refuseChallenge,
	sendChallenge, sentChallenge,
} from '../game/challenges.mjs';
import { contactsOf } from '../game/contacts.mjs';
import { opponentOf } from '../game/duel.mjs';
import { findDuel } from '../game/duels.mjs';
import { GAMES, releasedGames } from '../game/games.mjs';
import { findByNumber, findPlayer } from '../game/players.mjs';
import { closedGames } from '../game/settings.mjs';
import { findTable } from '../game/tables.mjs';

const MAX_ANSWER = 100;

const describe = async challenge => ({
	id: challenge.id,
	player: await findPlayer(challenge.playerId),
	opponent: await findPlayer(challenge.opponentId),
	game: GAMES.get(challenge.gameId),
	table: challenge.tableId === null ? null : await findTable(challenge.tableId),
});
export async function list(req, res) {
	const sent = await sentChallenge(req.player.id);
	res.page('challenge/list', {
		received: await Promise.all((await receivedChallenges(req.player.id)).map(describe)), sent: sent && await describe(sent),
	});
}
export async function friends(req, res) {
	res.page('challenge/friends', {
		friends: await Promise.all((await contactsOf(req.player.id, 'friend')).map(async player => ({ player, available: await isAvailable(player) }))),
	});
}
/** Le même formulaire s'ouvre depuis le menu d'un joueur dans la salle d'une table. */
export async function form(req, res) {
	const opponent = found(await findByNumber(req.params.number ?? req.query.integer('to')));
	res.page('challenge/new', {
		opponent,
		wanted_table: req.query.integer('group'),
		problem: await challengeProblem(req.player, opponent),
		games: releasedGames,
		tables: await commonTables(req.player, opponent),
	});
}

async function sendingProblem(player, opponent, game, tableId) {
	if (!game?.released) return 'Choisissez un jeu.';
	if (closedGames().includes(game.id)) return 'Ce jeu est fermé pour le moment.';
	if (tableId !== null) {
		const table = (await commonTables(player, opponent)).find(({ id }) => id === tableId);
		if (!table) return 'Vous ne faites pas tous les deux partie de cette table.';
		if (!table.games.includes(game.id)) return 'Ce jeu ne compte pas pour le classement de cette table.';
	}
	return challengeProblem(player, opponent);
}
export async function send(req, res) {
	const opponent = found(await findByNumber(req.form.integer('to')));
	const game = GAMES.get(req.form.integer('game')), tableId = req.form.integer('table') || null;
	const problem = await sendingProblem(req.player, opponent, game, tableId);
	if (problem) return res.errors(problem);
	await sendChallenge(req.player.id, opponent.id, game.id, tableId);
	res.load('defy');
}
/** Bouton de fin d'un match amical : le même jeu, contre le même adversaire. */
export async function rematch(req, res) {
	const duel = found(await findDuel(req.params.duel)), seat = found(duel.seatOf(req.player.id));
	found(duel.kind === 'friendly');
	const opponent = found(await findPlayer(duel.players[opponentOf(seat)]));
	const problem = await sendingProblem(req.player, opponent, GAMES.get(duel.gameId), null);
	if (problem) return res.alert(problem);
	await sendChallenge(req.player.id, opponent.id, duel.gameId, null);
	res.load('defy');
}
export async function cancel(req, res) {
	await cancelChallenge(req.player.id);
	res.load('defy');
}

const find = async req => found(await receivedChallenge(req.params.id, req.player.id));
export async function accept(req, res) {
	const duel = await acceptChallenge(await find(req));
	if (duel === null) return res.page('challenge/failed');
	res.load(`game/${duel.gameId}`);
}
export async function refuse(req, res) {
	await refuseChallenge(await find(req), req.form.text('reason', MAX_ANSWER));
	res.load('defy');
}

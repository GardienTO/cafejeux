// Adresses JSON appelées par public/js/duel/ pendant la recherche et la partie, et parties regardées.
import { now } from '../core/clock.mjs';
import { found } from '../core/http.mjs';
import { opponentOf } from '../game/duel.mjs';
import { findDuel, messagesOf, recordingOf } from '../game/duels.mjs';
import { GAMES } from '../game/games.mjs';
import { acceptInvitation, cancelSearch, declineInvitation, hasStandby, search as searchDuel } from '../game/matchmaker.mjs';
import { InvalidMessageError } from '../game/message-rules.mjs';
import { findPlayer, findPlayers } from '../game/players.mjs';
import { findPurse } from '../game/purses.mjs';
import { claim as claimEnd, dispute, hear, leaveDuel, prepareDuel, relay, updateDuel } from '../game/referee.mjs';
import { experienceIn } from '../game/scores.mjs';
import { closedGames } from '../game/settings.mjs';

/** Les spectateurs voient la partie plus tard que les joueurs : les messages qui se sont croisés sont alors en ordre. */
const RECORDING_DELAY = 3_000;

async function describe(duel, player) {
	const seat = duel.seatOf(player.id);
	const opponent = await findPlayer(duel.players[opponentOf(seat)]);
	const { level, progress } = await experienceIn(opponent.id, duel.gameId);
	return {
		id: duel.id,
		seat,
		kind: duel.kind,
		table: duel.tableId,
		names: seat === 1 ? [player.displayName, opponent.displayName] : [opponent.displayName, player.displayName],
		opponent: { number: opponent.number, avatar: opponent.avatar?.gfx ?? null, level, progress },
		options: duel.options,
		start: seat === 1 ? duel.start : null,
	};
}
/** Appelée chaque seconde jusqu'à trouver un adversaire. */
export async function search(req, res) {
	const game = GAMES.get(req.params.game);
	found(game?.released && !closedGames().includes(game.id));
	let duel = await searchDuel(req.player.id, game.id);
	if (duel === 'busy') return res.status(409).data({});
	if (duel === 'no-sugar') return res.status(402).data({});
	if (duel?.seatOf(req.player.id) === 1) duel = await prepareDuel(duel);
	const { freeSugar, boughtSugar } = await findPurse(req.player.id);
	res.data({
		duel: duel && await describe(duel, req.player),
		hasStandby: duel === null && await hasStandby(game.id, req.player.id),
		sugar: { free: freeSugar, bought: boughtSugar },
	});
}
export async function cancel(req, res) {
	await cancelSearch(req.player.id);
	res.data({});
}
/** Réponse d'un joueur contre un robot : sa page s'ouvre alors sur la vraie partie. */
export async function accept(req, res) { res.data({ started: await acceptInvitation(req.player.id) !== null }); }
export async function decline(req, res) {
	await declineInvitation(req.player.id);
	res.data({});
}

async function find(req) {
	const duel = found(await findDuel(req.params.duel));
	return [duel, found(duel.seatOf(req.player.id))];
}
/** Appelée chaque seconde. `from` : nombre de messages déjà reçus de l'adversaire. */
export async function show(req, res) {
	const [before, seat] = await find(req);
	const duel = await hear(before, seat);
	const messages = await messagesOf(duel.id, opponentOf(seat), req.query.integer('from'));
	const state = JSON.stringify({
		turn: duel.turn, started: duel.turnStartedAt !== null, time: [duel.timeLeft(1), duel.timeLeft(2)],
		end: duel.outcome, isShort: duel.isShort,
	});
	// Les messages sont déjà en JSON : les décoder ici pourrait les changer.
	res.data(`{"messages":[${messages.join(',')}],"state":${state}}`);
}
export async function send(req, res) {
	const [duel, seat] = await find(req);
	if (duel.outcome === null) {
		try {
			await relay(duel, seat, req.params.position, req.body);
		} catch (error) {
			if (!(error instanceof InvalidMessageError)) throw error;
			return res.status(400).data({});
		}
	}
	res.data({});
}
/** La partie de ce joueur est finie : « won », « not-won », ou « broken » en panne. */
export const claim = result => async (req, res) => {
	const [duel, seat] = await find(req);
	if (result === 'broken') await dispute(duel, seat);
	else await claimEnd(duel, seat, result === 'won');
	res.data({});
};
export async function leave(req, res) {
	await leaveDuel(...await find(req));
	res.data({});
}

/** Partie en cours ou finie : le navigateur rejoue les messages des deux joueurs. */
export async function watch(req, res) {
	const duel = found(await findDuel(req.params.duel)), game = found(GAMES.get(duel.gameId));
	const all = await findPlayers(Object.values(duel.players));
	const players = { 1: all[duel.players[1]], 2: all[duel.players[2]] };
	res.page('game/watch', {
		duel,
		game,
		players,
		experiences: { 1: await experienceIn(players[1].id, game.id), 2: await experienceIn(players[2].id, game.id) },
		recording: {
			id: duel.id, game: game.id, file: game.slug, names: [players[1].displayName, players[2].displayName], options: duel.options,
		},
	});
}
/** Appelée en boucle par public/js/duel/watch.js. `from` : nombre de messages déjà reçus. */
export async function recording(req, res) {
	const duel = await updateDuel(found(await findDuel(req.params.duel)));
	const messages = await recordingOf(duel.id, req.query.integer('from'), duel.outcome === null ? now() - RECORDING_DELAY : now());
	const state = JSON.stringify({
		winner: duel.outcome === null ? duel.announcedWinner : duel.outcome.winner, end: duel.outcome?.reason ?? null,
	});
	res.data(`{"messages":[${messages.map(({ seat, sentAt, payload }) => `[${seat},${sentAt},${payload}]`).join(',')}],"state":${state}}`);
}

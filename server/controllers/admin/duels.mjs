import { DAY, now } from '../../core/clock.mjs';
import { found } from '../../core/http.mjs';
import { contradictions as findContradictions, latestDuels, unevenPairs, unfinishedDuels } from '../../game/audit.mjs';
import { findDuel } from '../../game/duels.mjs';
import { GAMES } from '../../game/games.mjs';
import { findPlayers } from '../../game/players.mjs';
import { cancelDuel, updateDuel } from '../../game/referee.mjs';
import { log } from '../../game/staff.mjs';
import { showPanel } from './panel.mjs';

const DAYS_CHECKED = 30;

export async function show(req, res, notes) {
	const since = now() - DAYS_CHECKED * DAY, unfinished = [];
	// Personne n'a peut-être encore remarqué que les joueurs d'une partie sont partis.
	for (const duel of await unfinishedDuels()) if ((await updateDuel(duel)).outcome === null) unfinished.push(duel);
	const latest = await latestDuels(), contradictions = await findContradictions(since), pairs = await unevenPairs(since);
	await showPanel(req, res, 'duels', {
		unfinished,
		latest,
		contradictions,
		pairs,
		days: DAYS_CHECKED,
		players: await findPlayers([
			...[...unfinished, ...latest].flatMap(duel => Object.values(duel.players)),
			...contradictions.map(row => row.playerId),
			...pairs.flatMap(pair => [pair.winner, pair.loser]),
		]),
		games: GAMES,
	}, notes);
}
export async function cancel(req, res) {
	const duel = found(await findDuel(req.params.duel));
	if (duel.outcome !== null) return show(req, res, { error: 'Cette partie était déjà terminée.' });
	await cancelDuel(duel);
	const names = Object.values(await findPlayers(Object.values(duel.players))).map(player => player.displayName);
	await log(req.player, `a annulé une partie de ${GAMES.get(duel.gameId)?.name} entre ${names.join(' et ')}`);
	await show(req, res, { done: 'La partie est annulée, et les sucres ont été rendus.' });
}

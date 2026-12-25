// Jeux, classements, file d'attente, parties contre un robot et sur un seul écran.
import { found } from '../core/http.mjs';
import { escapeJson } from '../core/text.mjs';
import { runningDuels } from '../game/duels.mjs';
import { GAMES, prototypes, releasedGames, sharedOptions } from '../game/games.mjs';
import { joinQueue, leaveQueue, queuedPlayers, standBy, waitingDuel, waitingPlayers } from '../game/matchmaker.mjs';
import { findPlayers } from '../game/players.mjs';
import { updateDuel } from '../game/referee.mjs';
import { isRobotGameShort, nextPrize, robotLimit, startRobotGame, winRobotGame } from '../game/robots.mjs';
import { experienceIn, ranking as readRanking, rankingPages, scoresOf } from '../game/scores.mjs';
import { currentPlayer } from '../guards.mjs';

const DUELS_SHOWN = 50;

export async function list(req, res) {
	res.page('game/list', { games: releasedGames, prototypes, waiting: await waitingPlayers(req.player.id) });
}
export async function show(req, res) {
	const game = found(GAMES.get(req.params.id));
	res.page('game/show', {
		game,
		// Quelqu'un attend déjà ce joueur : la page démarre sans un clic.
		expected: (await waitingDuel(req.player.id))?.gameId === game.id,
		options: await sharedOptions(game.id, [req.player]),
		player: req.player,
		experience: await experienceIn(req.player.id, game.id),
	});
}

/** Une adresse comme game/rankings?game=6;page=2 demande aussi l'un des classements. */
export async function rankings(req, res) {
	const game = GAMES.get(req.query.integer('game'));
	res.page('game/rankings', {
		games: releasedGames,
		scores: await scoresOf(req.player.id),
		part: game ? `game/${game.id}/ranking?page=${Math.max(1, req.query.integer('page'))}` : null,
	});
}
export async function ranking(req, res) {
	const game = GAMES.get(req.params.id);
	found(game?.released);
	const pages = await rankingPages(game.id), page = req.query.page(pages);
	const scores = await readRanking(game.id, page);
	res.page('game/ranking', { game, scores, players: await findPlayers(scores.map(score => score.playerId)), player: req.player, page, pages });
}

export async function observe(req, res) {
	const duels = [];
	// Personne n'a peut-être encore remarqué que les joueurs d'une partie sont partis.
	for (const duel of await runningDuels('bar', DUELS_SHOWN)) if (!(await updateDuel(duel)).isOver) duels.push(duel);
	res.page('game/observe', {
		duels, games: Object.fromEntries(GAMES), players: await findPlayers(duels.flatMap(duel => Object.values(duel.players))),
	});
}
export async function queue(req, res) {
	res.page('game/queue', { waiting: (await queuedPlayers()).includes(req.player.id) });
}
/** ?queue=1 entre dans la file d'attente, et ?queue=0 en sort. */
export async function changeQueue(req, res) {
	if (req.query.text('queue') === '1') {
		await joinQueue(req.player.id);
		return res.page('game/queue_joined');
	}
	await leaveQueue(req.player.id);
	await queue(req, res);
}

/** Page à part où deux joueurs partagent le même écran, ouverte à tous. */
export async function local(req, res) {
	const game = found(GAMES.get(req.params.id));
	const player = await currentPlayer(req);
	res.page('game/local', {
		game,
		config: escapeJson(JSON.stringify({
			id: game.id,
			file: game.slug,
			players: [player?.displayName ?? 'Joueur 1', 'Joueur 2'],
			options: game.options.map(option => !player?.disabledOptions.includes(option.key)),
			sound: player?.soundEnabled ?? true,
		})),
	});
}

/** Ce que disent les navigateurs des parties contre un robot, jouées sans le site. */
export async function startRobot(req, res) {
	const game = GAMES.get(req.query.integer('game'));
	if (game?.released) await standBy(game.id, req.player.id);
	await startRobotGame(req.player.id, req.query.integer('level'));
	res.data({ caps: await nextPrize(req.player.id), limit: robotLimit() });
}
export async function winRobot(req, res) {
	const isShort = await isRobotGameShort(req.player.id);
	res.data({ caps: await winRobotGame(req.player.id), limit: robotLimit(), isShort });
}

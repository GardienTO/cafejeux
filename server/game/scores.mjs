// Expérience et niveaux, gagnés à chaque partie, et classement des parties du bar.
import * as db from '../core/db.mjs';

export const POINTS_PER_GAME = 10, POINTS_PER_VICTORY = 20;
/** Points au classement avant la première partie, et gain le plus grand. */
const FIRST_RATING = 1000, MAX_GAIN = 32;
/**
 * L'échelle d'origine est inconnue : celle-ci donne le deuxième niveau après deux à quatre parties, puis chaque niveau est plus long.
 */
const FIRST_LEVEL = 40, LEVEL_INCREASE = 10;
/** Caps offerts à chaque niveau, avant le dixième et après. */
const CAPS_PER_LEVEL = 5, CAPS_PER_HIGH_LEVEL = 10, HIGH_LEVEL = 10;
export const SCORES_PER_PAGE = 15;

const toLeave = level => FIRST_LEVEL + (level - 1) * LEVEL_INCREASE;
/** `progress` : remplissage de la barre du niveau, de 0 à 1. */
function experienceOf(points) {
	let level = 1, rest = points;
	while (rest >= toLeave(level)) rest -= toLeave(level++);
	return { points, level, progress: rest / toLeave(level) };
}
function capsBetween(before, after) {
	let caps = 0;
	for (let level = before.level + 1; level <= after.level; level++) caps += level < HIGH_LEVEL ? CAPS_PER_LEVEL : CAPS_PER_HIGH_LEVEL;
	return caps;
}
/** Points gagnés. `result` : 1 pour une victoire, 0,5 pour un match nul, 0 pour une défaite. */
function ratingGain(rating, opponentRating, result) {
	const gain = MAX_GAIN * (result - 1 / (1 + 10 ** ((opponentRating - rating) / 400)));
	return Math.sign(gain) * Math.round(Math.abs(gain));
}

const hydrate = ({ experience, position, ...score }, rank = null) => ({ ...score, experience: experienceOf(experience), rank });

/** { id du jeu : { experience, rating, rank } }. `rating` est null avant la première partie au bar. */
export async function scoresOf(playerId) {
	const scores = await db.shapes(
		`SELECT score.*, (
		   SELECT COUNT(*) + 1 FROM score AS better WHERE better.game_id = score.game_id AND better.rating > score.rating
		 ) AS position FROM score WHERE player_id = :playerId ORDER BY game_id`, { playerId },
	);
	return Object.fromEntries(scores.map(score => [score.gameId, hydrate(score, score.rating === null ? null : score.position)]));
}
export const experienceIn = async (playerId, gameId) => experienceOf(await db.count(
	'SELECT experience FROM score WHERE player_id = :playerId AND game_id = :gameId', { playerId, gameId },
));
export async function ranking(gameId, page) {
	const first = (page - 1) * SCORES_PER_PAGE;
	return (await db.shapes(
		`SELECT * FROM score WHERE game_id = :gameId AND rating IS NOT NULL ORDER BY rating DESC, player_id LIMIT :limit OFFSET :first`,
		{ gameId, limit: SCORES_PER_PAGE, first },
	)).map((score, i) => hydrate(score, first + i + 1));
}
export const rankingPages = async gameId => db.pages(
	await db.count('SELECT COUNT(*) FROM score WHERE game_id = :gameId AND rating IS NOT NULL', { gameId }), SCORES_PER_PAGE,
);

/** Rend les caps des nouveaux niveaux. */
export async function addExperience(playerId, gameId, points) {
	const total = await db.count(
		`INSERT INTO score (player_id, game_id, experience) VALUES (:playerId, :gameId, :points)
		 ON CONFLICT (player_id, game_id) DO UPDATE SET experience = score.experience + excluded.experience RETURNING experience`,
		{ playerId, gameId, points },
	);
	return capsBetween(experienceOf(total - points), experienceOf(total));
}
/** `rating` : null pour retirer le joueur du classement. */
export const saveScore = (playerId, gameId, experience, rating) => db.run(
	`INSERT INTO score (player_id, game_id, experience, rating) VALUES (:playerId, :gameId, :experience, :rating)
	 ON CONFLICT (player_id, game_id) DO UPDATE SET experience = excluded.experience, rating = excluded.rating`,
	{ playerId, gameId, experience, rating },
);
/** `result` : celui du premier. `onlyLosses` : personne ne gagne de points, mais on peut en perdre. */
export async function rate(gameId, firstId, secondId, result, onlyLosses = false) {
	// Une partie trop courte ne donne pas d'expérience : ces lignes peuvent manquer.
	if (onlyLosses) for (const playerId of [firstId, secondId].sort()) await addExperience(playerId, gameId, 0);
	// Toujours dans le même ordre : deux parties qui finissent ensemble ne s'attendent pas l'une l'autre.
	const lines = await db.rows(
		`SELECT player_id, COALESCE(rating, ${FIRST_RATING}) AS rating FROM score
		 WHERE game_id = :gameId AND player_id IN (:firstId, :secondId) ORDER BY player_id FOR UPDATE`, { gameId, firstId, secondId },
	);
	const ratings = Object.fromEntries(lines.map(line => [line.player_id, line.rating]));
	const gain = ratingGain(ratings[firstId], ratings[secondId], result);
	for (const [playerId, points] of [[firstId, gain], [secondId, -gain]]) {
		if (onlyLosses && points >= 0) continue;
		await db.run(
			'UPDATE score SET rating = :rating WHERE player_id = :playerId AND game_id = :gameId',
			{ playerId, gameId, rating: ratings[playerId] + points },
		);
	}
}

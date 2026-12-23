// Chiffres et recherche de joueurs, pour l'administration.
import * as db from '../core/db.mjs';
import { DAY, dayOf, fromLocal, local, now } from '../core/clock.mjs';
import { Player, onlineSince } from './players.mjs';

const DAYS = 14;
export const PLAYERS_PER_PAGE = 25;
export const FILTERS = {
	all: { label: 'Tous les joueurs', condition: 'true' },
	online: { label: 'En ligne', condition: 'seen_at >= :online' },
	banned: { label: 'Suspendus', condition: 'banned_until > :now' },
	muted: { label: 'Privés de parole', condition: 'muted_until > :now' },
	moderators: { label: 'Modérateurs nommés ici', condition: 'is_moderator' },
};
export const SORTS = {
	seen: { label: 'Dernière visite', order: 'seen_at DESC, number DESC' },
	created: { label: 'Inscription', order: 'number DESC' },
	name: { label: 'Nom', order: 'lower(display_name), number' },
	sugar: { label: 'Sucres roux', order: 'bought_sugar DESC, number' },
	caps: { label: 'Caps', order: 'caps DESC, number' },
};

/** `text` : morceau de nom, numéro ou id Eternaltwin, ou rien. */
function condition(text, filter) {
	return [
		`${FILTERS[filter].condition} AND (:text = '' OR lower(display_name) LIKE :pattern ESCAPE '!' OR id = :text OR number = :number)`,
		{ text, pattern: `%${db.like(text)}%`, number: /^\d{1,9}$/.test(text) ? Number(text) : 0, now: now(), online: onlineSince() },
	];
}
export async function browsePlayers(text, filter, sort, page) {
	const [where, values] = condition(text, filter);
	return (await db.rows(
		`SELECT * FROM player WHERE ${where} ORDER BY ${SORTS[sort].order} LIMIT :limit OFFSET :first`,
		{ ...values, limit: PLAYERS_PER_PAGE, first: (page - 1) * PLAYERS_PER_PAGE },
	)).map(line => new Player(line));
}
export const countPlayers = (text, filter) => db.count(`SELECT COUNT(*) FROM player WHERE ${condition(text, filter)[0]}`, condition(text, filter)[1]);

/** Minuit, il y a tant de jours. */
function midnight(daysAgo) {
	const { year, month, day } = local(now());
	return fromLocal(year, month, day - daysAgo);
}
export async function totals() {
	const [players, duels] = await Promise.all([
		db.row(
			`SELECT COUNT(*) AS players, COUNT(*) FILTER (WHERE seen_at >= :online) AS online, COUNT(*) FILTER (WHERE seen_at >= :month) AS month,
			   COUNT(*) FILTER (WHERE created_at >= :week) AS new, COUNT(*) FILTER (WHERE banned_until > :now) AS banned,
			   COALESCE(SUM(bought_sugar), 0) AS sugar, COALESCE(SUM(caps), 0) AS caps FROM player`,
			{ online: onlineSince(), month: now() - 30 * DAY, week: now() - 7 * DAY, now: now() },
		),
		db.row(
			`SELECT COUNT(*) FILTER (WHERE ended_at IS NULL) AS running,
			   COUNT(*) FILTER (WHERE ended_at IS NOT NULL AND end_reason <> 'cancelled') AS games,
			   COUNT(*) FILTER (WHERE ended_at >= :today AND end_reason <> 'cancelled') AS games_today FROM duel`, { today: midnight(0) },
		),
	]);
	return {
		...players,
		...duels,
		tables: await db.count('SELECT COUNT(*) FROM game_table'),
		posts: await db.count('SELECT COUNT(*) FROM forum_post'),
		messages: await db.count('SELECT COUNT(*) FROM private_message'),
	};
}
/** [{ day, comme « 21/05 », players, games }] pour les derniers jours. */
export async function activity() {
	const days = [];
	for (let i = DAYS - 1; i >= 0; i--) {
		const start = midnight(i), day = dayOf(start), [, month, number] = day.split('-');
		days.push({
			day: `${number}/${month}`,
			players: await db.count('SELECT COUNT(*) FROM daily_drink WHERE day = :day', { day }),
			games: await db.count(
				`SELECT COUNT(*) FROM duel WHERE ended_at >= :start AND ended_at < :end AND end_reason <> 'cancelled'`,
				{ start, end: midnight(i - 1) },
			),
		});
	}
	return days;
}
/** Parties du mois : [{ gameId, total }], le jeu le plus joué d'abord. */
export const popularity = () => db.shapes(
	`SELECT game_id, COUNT(*) AS total FROM duel WHERE ended_at >= :since AND end_reason <> 'cancelled'
	 GROUP BY game_id ORDER BY total DESC, game_id`, { since: now() - 30 * DAY },
);
export const serverState = async () => ({
	node: process.versions.node,
	database: await db.value('SHOW server_version'),
	size: await db.count('SELECT pg_database_size(current_database())'),
	started: Date.now() - process.uptime() * 1000,
});

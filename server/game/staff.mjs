// Administrateurs, modérateurs, signalements et journal de l'administration.
import { config } from '../config.mjs';
import * as db from '../core/db.mjs';
import { now } from '../core/clock.mjs';
import { cutAt, lengthOf } from '../core/text.mjs';
import { notify } from './messages.mjs';
import { findPlayers, namedModerators } from './players.mjs';

const MAX_REPORTS = 50, ENTRIES_PER_PAGE = 30, MAX_QUOTE = 200;

/**
 * Nommés par CAFEJEUX_ADMINISTRATORS : personne ne peut le devenir depuis le site. Les comptes d'un Eternaltwin de test changent d'id
 * à chaque démarrage : leur nom suffit.
 */
export const isAdministrator = player => config.administrators.includes(player.id)
	|| config.isLocal && config.administrators.includes(player.displayName);
/** Ceux que nomme CAFEJEUX_MODERATORS, ceux que choisissent les administrateurs, et ces derniers. */
export const isModerator = player => player.isModerator || config.moderators.includes(player.id) || isAdministrator(player);
/** Un signalement n'est proposé que si quelqu'un peut le lire. */
export const canReport = async () => config.moderators.length + config.administrators.length > 0 || (await namedModerators()).length > 0;

/** `source` : ce qui est signalé, comme « post 12 ». `context` : le même pour les modérateurs, comme « Message privé ». */
export async function report(reporter, author, source, context, text) {
	const added = await db.run(
		`INSERT INTO report (id, reporter_id, author_id, source, context, content, sent_at)
		 VALUES (:id, :reporterId, :authorId, :source, :context, :text, :now) ON CONFLICT (reporter_id, source) DO NOTHING`,
		{ id: await db.next('report'), reporterId: reporter.id, authorId: author.id, source, context, text, now: now() },
	);
	if (added === 0) return;
	const moderators = {
		...await findPlayers([...config.moderators, ...config.administrators]),
		...Object.fromEntries((await namedModerators()).map(player => [player.id, player])),
	};
	const data = { context, author: author.displayName, number: author.number, text };
	for (const id of Object.keys(moderators)) await notify('report', id, reporter.id, data);
}
export const waitingReports = () => db.shapes('SELECT * FROM report WHERE handled_at IS NULL ORDER BY id LIMIT :limit', { limit: MAX_REPORTS });
export const countReports = () => db.count('SELECT COUNT(*) FROM report WHERE handled_at IS NULL');
/** Faux si quelqu'un d'autre l'a déjà fait. */
export const closeReport = async id => await db.run(
	'UPDATE report SET handled_at = :now WHERE id = :id AND handled_at IS NULL', { id, now: now() },
) > 0;

/** `summary` : comme « a donné 20 sucres roux ». */
export const log = async (author, summary, target = null) => db.run(
	`INSERT INTO staff_log (id, author, player_id, player_name, summary, done_at)
	 VALUES (:id, :author, :playerId, :playerName, :summary, :now)`,
	{
		id: await db.next('staff_log'), author: author.displayName, playerId: target?.id ?? null, playerName: target?.displayName ?? null,
		summary, now: now(),
	},
);
export function logPostDeletion(author, post, target) {
	const quote = lengthOf(post.content) > MAX_QUOTE ? `${cutAt(post.content, MAX_QUOTE - 1)}…` : post.content;
	return log(author, `a supprimé un message du forum : ${quote}`, target);
}
export const logEntries = page => db.shapes(
	'SELECT * FROM staff_log ORDER BY id DESC LIMIT :limit OFFSET :first', { limit: ENTRIES_PER_PAGE, first: (page - 1) * ENTRIES_PER_PAGE },
);
export const logPages = async () => db.pages(await db.count('SELECT COUNT(*) FROM staff_log'), ENTRIES_PER_PAGE);
export const logEntriesAbout = playerId => db.shapes(
	'SELECT * FROM staff_log WHERE player_id = :playerId ORDER BY id DESC LIMIT :limit', { playerId, limit: ENTRIES_PER_PAGE },
);

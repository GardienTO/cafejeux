// Messages privés, et lettres du café. Chaque sorte a un bloc dans templates/message/content.html.twig.
import * as db from '../core/db.mjs';
import { now } from '../core/clock.mjs';
import { earnCaps } from './purses.mjs';

const SUBJECTS = {
	text: 'Message',
	gift: 'Un cadeau pour vous !',
	invitation: 'Invitation à une table',
	application: 'Une candidature pour votre table',
	accepted: 'Bienvenue à la table !',
	sponsored: 'Un nouveau filleul !',
	loyalty: 'Ca fait plaisir de vous revoir :)',
	first_victory: 'Bravo pour cette victoire !',
	ten_games: 'Déjà 10 parties !',
	level: 'Vous passez au niveau 2 !',
	report: 'Signalement',
	present: 'Un cadeau du café !',
	/** Texte d'un administrateur au nom du café. */
	notice: 'Des nouvelles du café',
};
const PER_PAGE = 10;
/** Caps offerts avec les lettres qui marquent la vie d'un joueur. */
const LETTER_CAPS = 5;

const insert = async (kind, recipientId, authorId, subject, content) => db.run(
	`INSERT INTO private_message (id, kind, recipient_id, author_id, subject, content, sent_at)
	 VALUES (:id, :kind, :recipientId, :authorId, :subject, :content, :now)`,
	{ id: await db.next('message'), kind, recipientId, authorId, subject, content, now: now() },
);
export const sendMessage = (authorId, recipientId, subject, content) => insert('text', recipientId, authorId, subject, content);
/** `authorId` : joueur à l'origine de la lettre, à qui répondre. `data` : ce que demande le modèle de cette lettre. */
export const notify = (kind, recipientId, authorId = null, data = {}) => (
	insert(kind, recipientId, authorId, SUBJECTS[kind], JSON.stringify(data))
);
export const announce = (recipientId, subject, text) => (
	insert('notice', recipientId, null, subject || SUBJECTS.notice, JSON.stringify({ text }))
);

function hydrate(message) {
	const isText = message.kind === 'text';
	return { ...message, content: isText ? message.content : '', data: isText ? {} : JSON.parse(message.content) };
}
export async function findMessage(id, recipientId) {
	const message = await db.shaped('SELECT * FROM private_message WHERE id = :id AND recipient_id = :recipientId', { id, recipientId });
	return message && hydrate(message);
}
export const receivedMessages = async (playerId, page) => (await db.shapes(
	'SELECT * FROM private_message WHERE recipient_id = :playerId ORDER BY id DESC LIMIT :limit OFFSET :first',
	{ playerId, limit: PER_PAGE, first: (page - 1) * PER_PAGE },
)).map(hydrate);
export const messagePages = async playerId => db.pages(
	await db.count('SELECT COUNT(*) FROM private_message WHERE recipient_id = :playerId', { playerId }), PER_PAGE,
);
export const countUnread = playerId => db.count(
	'SELECT COUNT(*) FROM private_message WHERE recipient_id = :playerId AND NOT is_read', { playerId },
);
export const lastUnreadAuthor = playerId => db.value(
	'SELECT author_id FROM private_message WHERE recipient_id = :playerId AND NOT is_read ORDER BY id DESC LIMIT 1', { playerId },
);
export const markRead = id => db.run('UPDATE private_message SET is_read = true WHERE id = :id', { id });
export const markAnswered = id => db.run('UPDATE private_message SET is_answered = true WHERE id = :id', { id });
export const deleteMessages = (ids, recipientId) => db.run(
	'DELETE FROM private_message WHERE recipient_id = :recipientId AND id = ANY(:ids)', { ids, recipientId },
);

/** Faux si ce joueur l'a déjà eue. */
const isFirst = async (kind, playerId) => await db.run(
	'INSERT INTO player_letter (player_id, kind) VALUES (:playerId, :kind) ON CONFLICT DO NOTHING', { playerId, kind },
) === 1;
/** Une lettre et des caps, une seule fois. */
export async function offerLetter(kind, playerId) {
	if (!await isFirst(kind, playerId)) return;
	await notify(kind, playerId);
	await earnCaps(playerId, LETTER_CAPS);
}
/** Les caps des niveaux sont donnés à la fin des parties. */
export async function explainLevels(playerId) {
	if (await isFirst('level', playerId)) await notify('level', playerId);
}

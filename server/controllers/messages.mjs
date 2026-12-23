// Messagerie.
import { found } from '../core/http.mjs';
import { cutAt, keepInks, lengthOf } from '../core/text.mjs';
import { contactKind, contactsOf } from '../game/contacts.mjs';
import {
	countUnread, deleteMessages, findMessage, markAnswered, markRead, messagePages, receivedMessages, sendMessage,
} from '../game/messages.mjs';
import { findByName, findPlayer, findPlayers, saveContactsOnly } from '../game/players.mjs';
import { inksOf } from '../game/shop.mjs';
import { canReport, report as sendReport } from '../game/staff.mjs';

const MIN_LENGTH = 4, MAX_LENGTH = 5000, MAX_SUBJECT = 60;

const pageOf = req => Math.max(1, req.query.integer('page'));
const find = async req => found(await findMessage(req.params.id, req.player.id));

/** Le cadre, qui demande ensuite la liste, et le message d'une adresse comme pvmsg?page=1;id=4 */
export const index = (req, res) => res.page('message/index', { page: pageOf(req), id: req.query.integer('id') });
export async function list(req, res) {
	const pages = await messagePages(req.player.id), page = req.query.page(pages);
	const messages = await receivedMessages(req.player.id, page);
	res.page('message/list', { messages, authors: await findPlayers(messages.map(message => message.authorId)), page, pages });
}
export async function show(req, res) {
	const message = await find(req), { authorId } = message;
	await markRead(message.id);
	res.page('message/show', {
		message,
		author: authorId && await findPlayer(authorId),
		contact: authorId && await contactKind(req.player.id, authorId),
		unread: await countUnread(req.player.id),
		page: pageOf(req),
		can_report: await canReport(),
	});
}

async function answerSubject(id, playerId) {
	const message = await findMessage(id, playerId);
	if (message?.kind !== 'text') return '';
	return cutAt(`${message.subject.startsWith('Re : ') ? '' : 'Re : '}${message.subject}`, MAX_SUBJECT);
}
export async function compose(req, res) {
	const answer = req.query.integer('re');
	res.page('message/new', {
		to: req.query.text('to', 64), answer, subject: await answerSubject(answer, req.player.id), inks: await inksOf(req.player.id),
	});
}
async function refuses(recipient, author) {
	const kind = await contactKind(recipient.id, author.id);
	return kind === 'blocked' || recipient.contactsOnly && kind !== 'friend';
}
export async function send(req, res) {
	const { player, form } = req;
	const content = keepInks(form.text('content', MAX_LENGTH), await inksOf(player.id));
	const recipient = await findByName(form.text('to', 64));
	const errors = [];
	if (recipient === null) errors.push("Cet utilisateur n'existe pas.");
	else if (await refuses(recipient, player)) errors.push("Votre message ne peut pas être envoyé : le destinataire l'a refusé.");
	if (lengthOf(content) < MIN_LENGTH) errors.push('Votre message doit faire au moins 4 caractères.');
	if (errors.length) return res.errors(...errors);
	await sendMessage(player.id, recipient.id, form.text('subject', MAX_SUBJECT) || '(sans sujet)', content);
	const answered = await findMessage(form.integer('re'), player.id);
	if (answered) await markAnswered(answered.id);
	res.page('message/sent', { recipient });
}

const showDeleted = async (req, res) => res.page('message/deleted', { page: pageOf(req), unread: await countUnread(req.player.id) });
export async function remove(req, res) {
	await deleteMessages([req.params.id], req.player.id);
	await showDeleted(req, res);
}
export async function removeAll(req, res) {
	await deleteMessages(req.form.integers('msgid'), req.player.id);
	await showDeleted(req, res);
}
/** Prévient les modérateurs, puis supprime le message. */
export async function report(req, res) {
	const message = await find(req);
	const author = message.authorId && await findPlayer(message.authorId);
	if (author) {
		await sendReport(req.player, author, `letter ${message.id}`, 'Message privé', `${message.subject}\n${message.content}`);
		await deleteMessages([message.id], req.player.id);
	}
	await showDeleted(req, res);
}

export async function preferences(req, res) {
	res.page('message/preferences', { player: req.player, blocked: await contactsOf(req.player.id, 'blocked') });
}
export async function savePreferences(req, res) {
	await saveContactsOnly(req.player.id, req.form.text('msgFromContact') === '1');
	res.load('pvmsg/prefs');
}

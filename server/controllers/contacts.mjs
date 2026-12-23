import { found } from '../core/http.mjs';
import { addContact, contactKind, contactsOf, removeContact } from '../game/contacts.mjs';
import { findByNumber, onlineSince, searchPlayers } from '../game/players.mjs';

const MAX_RESULTS = 50;

/** `rid` est l'id de l'élément survolé. Avec `field`, un clic écrit le nom de l'ami dans le champ de cet id. */
export async function tip(req, res) {
	res.page('contact/tip', {
		friends: await contactsOf(req.player.id, 'friend'), reference: req.query.text('rid'), field: req.query.text('field'),
	});
}
export const change = (kind, isAdded) => async (req, res) => {
	const other = found(await findByNumber(req.params.number));
	if (isAdded) await addContact(req.player.id, other.id, kind);
	else if (await contactKind(req.player.id, other.id) === kind) await removeContact(req.player.id, other.id);
	res.page('contact/changed', {
		player: other,
		added: isAdded,
		blocking: kind === 'blocked',
		blocked: await contactKind(req.player.id, other.id) === 'blocked',
		redirect: req.query.text('redir', 20),
	});
};
export const searchForm = (req, res) => res.page('contact/search', { online: req.query.has('online') });
export async function search(req, res) {
	const name = req.form.text('name', 32), isOnline = req.form.has('online');
	res.page('contact/results', {
		players: name === '' && !isOnline ? [] : await searchPlayers(name, isOnline ? onlineSince() : 0, MAX_RESULTS),
	});
}

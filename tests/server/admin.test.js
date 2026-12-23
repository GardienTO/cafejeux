import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DAY, HOUR, SECOND } from '../../server/core/clock.mjs';
import { findUnfinished } from '../../server/game/duels.mjs';
import { countUnread } from '../../server/game/messages.mjs';
import { findPlayer, saveProfile } from '../../server/game/players.mjs';
import { earnCaps, findPurse } from '../../server/game/purses.mjs';
import { closedGames, prices, setting } from '../../server/game/settings.mjs';
import { itemsOf, itemsOfType } from '../../server/game/shop.mjs';
import { findTable } from '../../server/game/tables.mjs';
import { decode, excludes, extract, includes, visible } from '../support/markup.js';
import { idOf, openSite } from '../support/site.js';
import { createTableOf } from '../support/tables.js';

const PAGES = [
	'admin', 'admin/players', 'admin/players/1', 'admin/gifts', 'admin/duels', 'admin/doubles', 'admin/tables', 'admin/news', 'admin/shop', 'admin/settings', 'admin/log',
];
// « Alice » n'est acceptée que parce que les tests ont un Eternaltwin local.
const site = openSite({ CAFEJEUX_ADMINISTRATORS: `Alice, ${idOf('Admin')}` });

const sheet = async (name, action = '') => `admin/players/${await site.number(name)}${action && `/${action}`}`;
const alice = async (name, action, form) => site.submit('Alice', await sheet(name, action), form);
const unread = async name => countUnread((await site.player(name)).id);
const days = count => count * DAY / SECOND;
const openTable = async (owner, member) => (await createTableOf(site, owner, { members: [member] })).id;
const post = (name, title, content) => site.submit(name, 'forum/5/post', { title, content, submit: 'x' });
async function startDuel(first, second) {
	await site.act(first, 'duel/search/5');
	await site.act(second, 'duel/search/5');
	return (await findUnfinished(idOf(first))).id;
}

test("les autres ne savent pas que l'administration existe", async () => {
	includes(await site.visit('Alice', 'head'), "'admin'");
	excludes(await site.visit('Bob', 'head'), "'admin'");
	for (const page of [...PAGES, 'admin/moderation']) {
		assert.equal(await site.statusOf('Alice', 'GET', page), 200, page);
		assert.equal(await site.statusOf('Bob', 'GET', page), 404, page);
	}
	assert.equal(await site.statusOf('Bob', 'POST', await sheet('Bob', 'purse'), { currency: 'brown', amount: 50, way: 'give' }), 404);
	assert.equal((await site.purse('Bob')).boughtSugar, 0);
	assert.equal(await site.guest().get('admin/players'), '<reboot/>');
});
test("rien ne s'envoie depuis un autre site", async () => {
	const { status } = await site.call('Alice', 'POST', await sheet('Bob', 'ban'), { headers: { 'Sec-Fetch-Site': 'cross-site' }, form: { days: 0 } });
	assert.equal(status, 403);
	assert.equal((await site.player('Bob')).isBanned, false);
});
test('un modérateur ne fait que modérer', async () => {
	await alice('Bob', 'moderator');
	includes(await site.visit('Bob', 'head'), "'admin'");
	assert.equal(await site.visit('Bob', 'admin'), '<load>admin/moderation</load>');
	excludes(await site.visit('Bob', 'admin/moderation'), 'admin/players');
	for (const page of PAGES.slice(1)) assert.equal(await site.statusOf('Bob', 'GET', page), 404, page);
	for (const action of ['ban', 'delete', 'purse', 'moderator']) {
		assert.equal(await site.statusOf('Bob', 'POST', await sheet('Carol', action), { name: 'Carol' }), 404, action);
	}
	includes(await site.submit('Bob', `admin/moderation/mute/${await site.number('Alice')}`, { hours: 24 }), 'Impossible');
	await alice('Bob', 'moderator');
	assert.equal(await site.statusOf('Bob', 'GET', 'admin/moderation'), 404);
});
test('donner et retirer des sucres et des caps', async () => {
	await alice('Bob', 'purse', { way: 'give', currency: 'brown', amount: 50, reason: 'Bug corrigé', letter: 1 });
	await alice('Bob', 'purse', { way: 'give', currency: 'caps', amount: 7 });
	await alice('Bob', 'purse', { way: 'give', currency: 'white', amount: 2 });
	const { boughtSugar, caps, freeSugar } = await site.purse('Bob');
	assert.deepEqual([boughtSugar, caps, freeSugar], [50, 7, 5]);
	assert.equal(await unread('Bob'), 1, 'seul le premier cadeau avait une lettre');
	await alice('Bob', 'purse', { way: 'take', currency: 'brown', amount: 20 });
	assert.equal((await site.purse('Bob')).boughtSugar, 30);
	await alice('Bob', 'purse', { way: 'take', currency: 'brown', amount: 99_999 });
	assert.equal((await site.purse('Bob')).boughtSugar, 0, 'rien ne descend sous zéro');
	includes(await alice('Bob', 'purse', { way: 'give', currency: 'brown', amount: -5 }), 'Indiquez une quantité');
	assert.equal(await site.statusOf('Alice', 'POST', await sheet('Bob', 'purse'), { currency: 'gold', amount: 1 }), 404);
	const log = await site.visit('Alice', 'admin/log');
	includes(log, 'a donné 50 ');
	includes(log, 'Bug corrigé');
	includes(await site.visit('Alice', await sheet('Bob')), 'a retiré 20 ');
});
test('les sucres blancs demandent la boisson du jour', async () => {
	await site.player('Bob');
	await site.wait(days(1));
	await site.act('Alice', 'user/drink?id=0');
	includes(await alice('Bob', 'purse', { way: 'give', currency: 'white', amount: 2 }), 'boisson du jour');
	excludes(await site.visit('Alice', 'admin/log'), 'a donné');
});
test('cadeaux et lettres à tous', async () => {
	await site.visit('Bob', 'live');
	await site.wait(days(8));
	await site.visit('Alice', 'live');
	await site.visit('Carol', 'live');
	await site.act('Alice', 'user/drink?id=0');
	const gift = { currency: 'brown', amount: 5, reason: 'Bonne année', letter: 1 };
	includes(await site.submit('Alice', 'admin/gifts', { ...gift, audience: 'week' }), '2 joueur(s)');
	includes(await site.submit('Alice', 'admin/gifts', { ...gift, audience: 'all' }), '3 joueur(s)');
	assert.deepEqual([(await findPurse(idOf('Bob'))).boughtSugar, (await findPurse(idOf('Carol'))).boughtSugar], [5, 10]);
	const letter = { audience: 'week', subject: 'Tournoi', text: 'Rendez-vous *ce soir*' };
	includes(await site.submit('Alice', 'admin/letters', letter), '2 joueur(s)');
	await site.act('Carol', 'user/drink?id=0');
	includes(await site.visit('Carol', 'pvmsg/list?page=1'), 'Tournoi');
});
test('donner et retirer des objets', async () => {
	const [drink] = itemsOfType('Drink'), [piece] = itemsOfType('Furniture');
	await alice('Bob', 'item', { item: drink.id });
	includes(await alice('Bob', 'item', { item: drink.id }), 'possède déjà');
	const furniture = extract(/\/furniture\/(\d+)\/remove/, await alice('Bob', 'item', { item: piece.id }));
	assert.equal((await itemsOf(idOf('Bob'))).length, 1);
	assert.equal(await site.statusOf('Alice', 'POST', await sheet('Carol', `furniture/${furniture}/remove`)), 404);
	await alice('Bob', `item/${drink.id}/remove`);
	excludes(decode(await alice('Bob', `furniture/${furniture}/remove`)), '/remove');
	assert.deepEqual(await itemsOf(idOf('Bob')), []);
});
test('changer un score', async () => {
	const changed = await alice('Bob', 'score', { game: 5, experience: 120, rating: 1500 });
	includes(changed, '120 XP');
	includes(changed, '1500 points');
	includes(await alice('Bob', 'score', { game: 5, experience: 0, rating: '' }), 'non classé');
});

test('un joueur banni reste dehors', async () => {
	await startDuel('Bob', 'Carol');
	await alice('Bob', 'ban', { days: 3, reason: 'Triche <b>' });
	assert.equal(await site.visit('Bob', 'game'), '<reboot/>');
	assert.equal(await site.submit('Bob', 'pvmsg/send', { content: 'x' }), '<reboot/>');
	const page = await site.visit('Bob', '/');
	includes(page, 'Triche &lt;b&gt;');
	includes(page, '/oauth/leave');
	assert.equal(await findUnfinished(idOf('Carol')), null, "l'adversaire est libre");
	await site.wait(days(3) + 1);
	excludes(await site.visit('Bob', '/'), 'Triche');
	await site.act('Alice', 'user/drink?id=0');
	const path = `admin/players/${(await findPlayer(idOf('Bob'))).number}`;
	await site.submit('Alice', `${path}/ban`, { days: 0, reason: '' });
	await site.wait(days(3000));
	assert.equal(await site.visit('Bob', 'game'), '<reboot/>');
	await site.act('Alice', 'user/drink?id=0');
	await site.act('Alice', `${path}/unban`);
	assert.notEqual(await site.visit('Bob', 'game'), '<reboot/>');
});
test('un joueur banni peut sortir, mais pas revenir avec un nouveau compte', async () => {
	await alice('Bob', 'ban', { days: 0, reason: 'Triche' });
	assert.equal(await site.statusOf('Bob', 'POST', 'oauth/leave'), 302);
	excludes((await site.call('Bob', 'GET', '/')).text, '/oauth/leave');
	const path = `admin/players/${(await findPlayer(idOf('Bob'))).number}`;
	await site.submit('Alice', `${path}/mute`, { hours: 24 });
	await site.submit('Alice', `${path}/delete`, { name: 'Bob' });
	assert.equal(await findPlayer(idOf('Bob')), null);
	await site.guest().signIn('Bob');
	const bob = await findPlayer(idOf('Bob'));
	assert.ok(bob.isBanned && bob.isMuted);
	assert.equal(bob.banReason, 'Triche');
});
test('les administrateurs ne peuvent pas être punis', async () => {
	for (const [action, form] of [['ban', { days: 0 }], ['mute', { hours: 1 }], ['delete', { name: 'Admin' }]]) {
		includes(await alice('Admin', action, form), 'Impossible', action);
	}
	assert.equal(await site.statusOf('Admin', 'GET', 'admin'), 200);
});
test("un joueur privé de parole ne peut plus écrire", async () => {
	await post('Bob', 'Bonjour', 'Salut');
	await alice('Bob', 'mute', { hours: 24 });
	const id = await openTable('Carol', 'Bob');
	const refused = {
		[`group/${id}/say`]: { text: 'Coucou', ink: 0 },
		'forum/5/post': { title: 'Encore', content: 'Moi', submit: 'x' },
		'forum/thread/1/reply': { content: 'Encore moi', submit: 'x' },
		'pvmsg/send': { to: 'Carol', content: 'Coucou' },
		'user/modifInfos': { city: 'Coucou' },
		'group/create': { name: 'Coucou', game_5: 1 },
		[`group/${id}/editDescription`]: { description: 'Coucou' },
	};
	for (const [path, form] of Object.entries(refused)) includes(await site.submit('Bob', path, form), 'privé de parole', path);
	excludes(await site.visit('Bob', 'forum/thread/1'), 'Encore');
	includes(await site.visit('Alice', 'admin/moderation'), 'Bob');
	await alice('Bob', 'mute', { hours: 0 });
	await site.submit('Bob', 'forum/thread/1/reply', { content: 'Encore moi', submit: 'x' });
	includes(await site.visit('Bob', 'forum/thread/1'), 'Encore moi');
});
test('un signalement est traité une fois', async () => {
	await post('Bob', 'Bonjour', 'Gros <mot>');
	const id = extract(/forum\/post\/(\d+)\/report/, await site.visit('Carol', 'forum/thread/1'));
	await site.act('Carol', `forum/post/${id}/report`);
	includes(await site.visit('Alice', 'head'), 'Administration (1)');
	includes(await site.visit('Alice', 'admin/moderation'), 'Gros &lt;mot&gt;');
	await site.act('Alice', 'admin/moderation/report/1/close');
	excludes(await site.visit('Alice', 'head'), 'Administration (1)');
	includes(decode(await site.act('Alice', 'admin/moderation/report/1/close')), "d'autre");
	await site.act('Alice', `admin/moderation/post/${id}/delete`);
	excludes(await site.visit('Bob', 'forum/5'), 'Bonjour');
});

test("l'accueil compte les parties du jour", async () => {
	await site.visit('Alice', 'live');
	const id = await startDuel('Bob', 'Carol');
	await site.call('Bob', 'POST', `duel/${id}/claim/won`);
	await site.call('Carol', 'POST', `duel/${id}/claim/not-won`);
	const page = visible(await site.visit('Alice', 'admin'));
	includes(page, 'Parties jouées 10/01 3 1 09/01 0 0', page);
	includes(page, '1 en ligne', page);
});
test('annuler une partie rend les sucres une fois', async () => {
	const id = await startDuel('Bob', 'Carol');
	assert.equal((await site.purse('Bob')).freeSugar, 2);
	includes(await site.visit('Alice', 'admin/duels'), id);
	await site.act('Alice', `admin/duels/${id}/cancel`);
	includes(await site.act('Alice', `admin/duels/${id}/cancel`), 'déjà terminée');
	for (const name of ['Bob', 'Carol']) assert.equal((await site.purse(name)).freeSugar, 3);
});
test('fermer le café', async () => {
	await alice('Mona', 'moderator');
	await startDuel('Bob', 'Carol');
	await site.submit('Alice', 'admin/settings/closure', { reason: 'Travaux <b>' });
	assert.equal(await site.visit('Bob', 'game'), '<reboot/>');
	assert.equal(await site.visit('Mona', 'game'), '<reboot/>', 'les modérateurs aussi');
	includes(await site.visit('Bob', '/'), 'Travaux &lt;b&gt;');
	assert.equal((await findPurse(idOf('Bob'))).freeSugar, 3, 'remboursé');
	includes(await site.visit('Alice', 'admin'), 'Le café est fermé');
	const page = await site.guest().get('/');
	includes(page, 'Travaux');
	includes(page, '/oauth/start', 'les administrateurs doivent pouvoir entrer');
	await site.submit('Alice', 'admin/settings/closure', { reason: '' });
	assert.notEqual(await site.visit('Bob', 'game'), '<reboot/>');
});
test('annonce', async () => {
	const notice = async () => (await site.news('Bob')).notice;
	await site.submit('Alice', 'admin/settings/notice', { text: 'Tournoi <b> ce soir', hours: 6 });
	includes(await site.visit('Bob', '/'), 'Tournoi &lt;b&gt; ce soir');
	includes(await notice(), 'Tournoi');
	await site.wait(6 * HOUR / SECOND + 1);
	assert.equal(await notice(), null);
	await site.submit('Alice', 'admin/settings/notice', { text: 'Encore', hours: 1 });
	await site.submit('Alice', 'admin/settings/notice', { text: '', hours: 1 });
	assert.equal(await notice(), null);
});
test('montants', async () => {
	await site.submit('Alice', 'admin/settings/amounts', {
		daily_round: 35, white_sugars: 9999, table_price: '', victory_caps: 'x', robot_caps: 12,
	});
	assert.equal(setting('white_sugars'), 100, 'la plus grande valeur');
	assert.equal(setting('table_price'), 30, 'un champ vide ne change rien');
	assert.equal(setting('victory_caps'), 1);
	assert.equal(setting('robot_caps'), 12);
	await site.act('Bob', 'bank/take');
	const { boughtSugar, freeSugar } = await site.purse('Bob');
	assert.deepEqual([boughtSugar, freeSugar], [35, 100]);
});
test('jeux fermés', async () => {
	const form = Object.fromEntries(Array.from({ length: 40 }, (_, i) => [`open_${i + 1}`, 1]));
	const { open_5: _, ...others } = form;
	await site.submit('Alice', 'admin/settings/games', others);
	assert.deepEqual(closedGames(), [5]);
	assert.equal(await site.statusOf('Bob', 'POST', 'duel/search/5'), 404);
	assert.equal(await site.statusOf('Bob', 'POST', 'duel/search/6'), 200);
	excludes(await site.visit('Bob', `defy/new?to=${await site.number('Carol')}`), 'value="5"');
	await site.submit('Alice', 'admin/settings/games', form);
	assert.deepEqual(closedGames(), []);
});
test('prix de la boutique', async () => {
	const drinks = itemsOfType('Drink'), [first, second] = drinks;
	const form = Object.fromEntries(drinks.flatMap(({ id, price }) => [[`price_${id}`, price], [`sale_${id}`, 1]]));
	form[`price_${first.id}`] = 3;
	delete form[`sale_${second.id}`];
	await site.submit('Alice', 'admin/shop/Drink', form);
	assert.deepEqual(prices(), { [first.id]: 3, [second.id]: null });
	excludes(await site.visit('Bob', 'shop/type/Drink'), second.name);
	await earnCaps(idOf('Bob'), 5000);
	await site.call('Bob', 'POST', `shop/${second.id}/buy`);
	assert.equal((await site.purse('Bob')).caps, 5000, "il n'est plus en vente");
	await site.submit('Alice', 'admin/shop/Drink', { reset: 1 });
	assert.deepEqual(prices(), {});
	includes(await site.visit('Bob', 'shop/type/Drink'), second.name);
});
test('nouvelles', async () => {
	await site.submit('Alice', 'admin/news', { title: 'Tournoi', content: '*Ce soir*', picture: 'bonus', letter: 1 });
	assert.equal(await unread('Alice'), 1);
	includes(await site.visit('Bob', 'news'), '<strong>Ce soir</strong>');
	await site.submit('Alice', 'admin/news/1', { title: 'Reporté', content: 'Demain', picture: 'tech' });
	includes(await site.visit('Bob', 'news'), 'Reporté');
	includes(await site.submit('Alice', 'admin/news', { title: 'Vide' }), 'Il faut un titre');
	await site.act('Alice', 'admin/news/1/delete');
	excludes(await site.visit('Bob', 'news'), 'Reporté');
});
test('tables', async () => {
	const id = await openTable('Bob', 'Carol');
	includes(await site.submit('Alice', 'admin/tables', { q: 'table' }), 'Ma table');
	const form = { name: 'La table ronde', description: 'Bienvenue', owner: await site.number('Carol') };
	await site.submit('Alice', `admin/tables/${id}`, form);
	const { name, ownerId } = await findTable(id);
	assert.deepEqual([name, ownerId], ['La table ronde', idOf('Carol')]);
	includes(await site.submit('Alice', `admin/tables/${id}`, { ...form, owner: await site.number('Dave') }), 'doit être un membre');
	assert.equal(await site.act('Alice', `admin/tables/${id}/delete`), '<load>admin/tables</load>');
	assert.equal(await findTable(id), null);
});
test('supprimer un compte', async () => {
	const own = await openTable('Bob', 'Carol'), other = await openTable('Carol', 'Bob');
	await startDuel('Bob', 'Carol');
	await post('Bob', 'Bonjour', 'Salut');
	includes(await alice('Bob', 'delete', { name: 'bob' }), 'ne correspond pas');
	assert.ok(await findPlayer(idOf('Bob')));
	assert.equal(await alice('Bob', 'delete', { name: 'Bob' }), '<load>admin/players</load>');
	assert.equal(await findPlayer(idOf('Bob')), null);
	assert.equal(await findTable(own), null);
	assert.ok(await findTable(other));
	assert.equal(await site.visit('Bob', 'game'), '<reboot/>', "la session n'est plus valable");
	for (const page of [...PAGES, 'admin/moderation']) await site.visit('Alice', page.replace(/1$/, await site.number('Alice')));
	includes(await site.visit('Alice', 'admin/log'), 'a supprimé le compte');
});
test('chercher des joueurs', async () => {
	for (const name of ['Bob', 'Bobby', 'Carol']) await site.player(name);
	includes(await site.submit('Alice', 'admin/players', { q: 'bob' }), '2 joueur(s)');
	includes(await site.visit('Alice', `admin/players?q=${idOf('Carol')}`), '1 joueur(s)');
	includes(await site.visit('Alice', 'admin/players?q=%25'), '0 joueur(s)');
	for (const sort of ['name', 'created', 'sugar', 'caps', 'seen', 'unknown']) {
		includes(await site.visit('Alice', `admin/players?filter=all;sort=${sort}`), '4 joueur(s)', sort);
	}
	await alice('Carol', 'ban', { days: 1, reason: '' });
	includes(await site.visit('Alice', 'admin/players?filter=banned'), '1 joueur(s)');
});
test('autres actions sur un joueur', async () => {
	await alice('Bob', 'note', { note: 'À surveiller <b>' });
	includes(await site.visit('Alice', await sheet('Bob')), 'À surveiller &lt;b&gt;');
	excludes(await site.visit('Bob', `user/${await site.number('Bob')}`), 'surveiller');
	await alice('Bob', 'letter', { subject: 'Bonjour', text: 'Bienvenue' });
	assert.equal(await unread('Bob'), 1);
	await site.act('Bob', 'bank/take');
	await alice('Bob', 'round');
	await site.act('Bob', 'bank/take');
	assert.equal((await site.purse('Bob')).boughtSugar, 40);
	await saveProfile(idOf('Bob'), null, 'Gros mot');
	await alice('Bob', 'city');
	assert.equal((await site.player('Bob')).city, '');
});

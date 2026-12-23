import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sendMessage } from '../../server/game/messages.mjs';
import { includes } from '../support/markup.js';
import { idOf, openSite } from '../support/site.js';
import { createTableOf } from '../support/tables.js';

const site = openSite();

const openTable = async (owner, ...members) => (await createTableOf(site, owner, { members })).id;
const say = (name, table, text) => site.statusOf(name, 'POST', `group/${table}/say`, { text, ink: 0 });
const chatOf = async (name, query) => (await site.news(name, query)).chat;
const usersOf = async name => (await site.news(name)).tables[0].users;

test('un invité ne reçoit rien', async () => {
	assert.equal(await site.guest().get('live'), '<reboot/>');
});
test("les membres d'une table s'entendent", async () => {
	const id = await openTable('Alice', 'Bob');
	const { last } = await chatOf('Bob');
	assert.equal(await say('Alice', id, 'Salut <b> :)'), 204);
	const chat = await chatOf('Bob', `?after=${last}`);
	const [{ room, name, html }] = chat.messages;
	assert.equal(chat.messages.length, 1);
	assert.deepEqual([room, name, chat.old], [`group_${id}`, 'Alice', false]);
	assert.ok(html.startsWith('Salut &lt;b&gt; <img'), html);
	assert.deepEqual((await chatOf('Bob', `?after=${chat.last}`)).messages, []);
	assert.deepEqual((await chatOf('Carol', `?after=${last}`)).messages, [], 'pas membre');
});
test('une nouvelle page montre la fin de la conversation', async () => {
	const id = await openTable('Alice', 'Bob');
	await say('Alice', id, 'Il y a longtemps');
	await site.wait(3700);
	await say('Alice', id, 'Maintenant');
	const { old, messages } = await chatOf('Bob');
	assert.ok(old);
	assert.deepEqual(messages.map(({ html }) => html), ['Maintenant']);
});
test('commandes', async () => {
	const id = await openTable('Alice', 'Bob');
	assert.equal(await say('Alice', id, '/mdr'), 204);
	assert.equal(await say('Alice', id, '/me danse'), 204);
	for (const text of ['/me', '/unknown', '   ']) assert.equal(await say('Alice', id, text), 400, text);
	assert.deepEqual((await chatOf('Alice')).messages.map(({ kind, html }) => [kind, html]), [['Lol', ''], ['speech', 'danse']]);
});
test('seuls les membres parlent et bougent', async () => {
	const id = await openTable('Alice', 'Bob');
	assert.equal(await say('Carol', id, 'Coucou'), 403);
	assert.equal(await site.statusOf('Carol', 'POST', `group/${id}/seat`, { seat: '1,2' }), 403);
	assert.equal(await site.statusOf('Alice', 'POST', `group/${id}/seat`, { seat: 'x' }), 400);
});
test('personne ne remplit la discussion', async () => {
	const id = await openTable('Alice', 'Bob');
	for (let i = 0; i < 30; i++) assert.equal(await say('Alice', id, 'Salut'), 204);
	includes(await site.submit('Alice', `group/${id}/say`, { text: 'Salut', ink: 0 }), 'Pas si vite');
	assert.equal(await say('Bob', id, 'Salut'), 204, 'chaque joueur a sa propre limite');
	await site.wait(60);
	assert.equal(await say('Alice', id, 'Salut'), 204);
});
test('une encre doit être achetée', async () => {
	const id = await openTable('Alice', 'Bob');
	await site.call('Alice', 'POST', `group/${id}/say`, { form: { text: 'Coucou', ink: 7 } });
	assert.equal((await chatOf('Alice')).messages[0].ink, 0);
});
test('les membres connectés sont dans la salle', async () => {
	const id = await openTable('Alice', 'Bob');
	const names = async () => (await usersOf('Alice')).map(({ name }) => name);
	await site.news('Bob');
	await site.news('Alice');
	assert.deepEqual(await names(), ['Alice', 'Bob']);
	await site.call('Bob', 'POST', `group/${id}/seat`, { form: { seat: '12,4' } });
	assert.equal((await usersOf('Alice'))[1].seat, '12,4');
	await site.wait(30);
	await site.news('Alice');
	await site.wait(30);
	assert.deepEqual(await names(), ['Alice'], 'Bob a fermé la page');
	await site.news('Bob');
	assert.equal((await usersOf('Alice'))[1].seat, null, 'Bob est de nouveau à la porte');
});
test('messages non lus et candidatures', async () => {
	const id = await openTable('Alice', 'Bob');
	const { unread } = await site.news('Alice');
	await sendMessage(idOf('Bob'), idOf('Alice'), 'Bonjour', 'Texte');
	const news = await site.news('Alice');
	assert.deepEqual([news.unread, news.from, news.applications], [unread + 1, 'Bob', []]);
	await site.act('Alice', `group/${id}/autoAccept?v=false`);
	await site.act('Carol', `group/${id}/join`);
	assert.equal((await site.news('Alice')).applications[0].name, 'Carol');
	assert.deepEqual((await site.news('Bob')).applications, [], 'Bob ne peut pas répondre');
});
test('plus de tables ne veut pas dire plus de requêtes', async () => {
	const count = async () => {
		await site.news('Alice');
		const before = site.pool.queries;
		await site.news('Alice');
		return site.pool.queries - before;
	};
	await openTable('Alice', 'Bob');
	const one = await count();
	for (const other of ['Bob', 'Carol', 'Bob', 'Carol']) await openTable('Alice', other);
	assert.equal((await site.news('Alice')).tables.length, 5);
	assert.equal(await count(), one);
});
test("place dans la file d'attente", async () => {
	assert.equal((await site.news('Alice')).queue, null);
	await site.act('Alice', 'game/queue?queue=1');
	await site.wait(1);
	await site.act('Bob', 'game/queue?queue=1');
	assert.deepEqual((await site.news('Bob')).queue, { position: 2, count: 2 });
	await site.act('Alice', 'game/queue?queue=0');
	assert.deepEqual((await site.news('Bob')).queue, { position: 1, count: 1 });
});
test('un joueur de la file est appelé', async () => {
	await site.act('Alice', 'game/queue?queue=1');
	let duel = null;
	for (let i = 0; i < 60 && duel === null; i++) {
		({ duel } = await site.json('Bob', 'POST', 'duel/search/5'));
		await site.news('Alice');
		await site.wait(1);
	}
	assert.ok(duel, "personne d'autre n'est venu : la file sert");
	assert.deepEqual((await site.news('Alice')).duel, { id: duel.id, game: 5, accepted: null });
	includes(await site.visit('Alice', 'game/5'), 'data-expected');
});
test("les joueurs d'une partie se parlent", async () => {
	await site.act('Alice', 'duel/search/5');
	const { duel: { id } } = await site.json('Bob', 'POST', 'duel/search/5');
	assert.equal(await site.statusOf('Alice', 'POST', `duel/${id}/say`, { text: 'Bien joué' }), 204);
	assert.equal(await site.statusOf('Carol', 'POST', `duel/${id}/say`, { text: 'Moi !' }), 404);
	assert.equal((await chatOf('Bob', `?after=0;party=${id}`)).messages[0].html, 'Bien joué');
	assert.deepEqual((await chatOf('Bob', '?after=0')).messages, [], "la partie n'est pas à l'écran");
	assert.deepEqual((await chatOf('Carol', `?after=0;party=${id}`)).messages, []);
});

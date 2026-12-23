import assert from 'node:assert/strict';
import { test } from 'node:test';
import { countUnread } from '../../server/game/messages.mjs';
import { excludes, includes } from '../support/markup.js';
import { idOf, openSite } from '../support/site.js';

const site = openSite();
const send = (content = 'Bonjour') => site.submit('Alice', 'pvmsg/send', { to: 'Bob', content });

test('un message arrive à son destinataire', async () => {
	await site.player('Bob');
	const sent = await site.submit('Alice', 'pvmsg/send', { to: 'bob', subject: 'Un café ?', content: 'Salut *toi*' });
	includes(sent, 'Votre message a été envoyé');
	includes(await site.visit('Bob', 'head'), '<span class="count">1</span>');
	includes(await site.visit('Bob', 'pvmsg/list'), 'Un café ?');
	includes(await site.visit('Bob', 'pvmsg/1'), '<strong>toi</strong>');
	excludes(await site.visit('Bob', 'head'), 'class="count"');
	assert.equal(await site.statusOf('Alice', 'GET', 'pvmsg/1'), 404, 'seul le destinataire le lit');
	await site.act('Alice', 'pvmsg/1/delete');
	await site.visit('Bob', 'pvmsg/1');
	await site.submit('Bob', 'pvmsg/mDelete', { msgid: 1 });
	assert.equal(await site.statusOf('Bob', 'GET', 'pvmsg/1'), 404);
});
test("le site explique pourquoi un message n'est pas parti", async () => {
	await site.player('Bob');
	const errors = await site.submit('Alice', 'pvmsg/send', { to: 'Personne', content: 'a' });
	includes(errors, 'existe pas');
	includes(errors, 'au moins 4 caractères');
	includes(await site.visit('Bob', 'pvmsg/list'), 'aucun message');
});
test("un joueur bloqué ne peut pas écrire", async () => {
	const alice = await site.number('Alice');
	await site.act('Bob', `user/${alice}/addBlackContact`);
	includes(await send(), 'refusé');
	await site.act('Bob', `user/${alice}/remBlackContact`);
	includes(await send(), 'a été envoyé');
});
test("un joueur peut n'accepter que ses amis", async () => {
	await site.submit('Bob', 'pvmsg/prefs', { msgFromContact: 1 });
	includes(await send(), 'refusé');
	await site.act('Bob', `user/${await site.number('Alice')}/addContact`);
	includes(await send(), 'a été envoyé');
});
test("personne n'envoie trop de lettres", async () => {
	await site.player('Bob');
	for (let i = 0; i < 20; i++) includes(await send(), 'a été envoyé');
	includes(await send(), 'Pas si vite');
	await site.visit('Alice', 'pvmsg/new');
	assert.equal(await countUnread(idOf('Bob')), 20);
	await site.wait(600);
	includes(await send(), 'a été envoyé');
});
test('plusieurs lettres sont supprimées ensemble', async () => {
	await site.player('Bob');
	for (let i = 0; i < 3; i++) await send();
	await site.submit('Alice', 'pvmsg/mDelete', { msgid: '1|2|3' });
	assert.equal(await site.statusOf('Bob', 'GET', 'pvmsg/1'), 200, 'celles des autres sont intactes');
	await site.submit('Bob', 'pvmsg/mDelete', { msgid: '1|3|x' });
	const statuses = [];
	for (const id of [1, 2, 3]) statuses.push(await site.statusOf('Bob', 'GET', `pvmsg/${id}`));
	assert.deepEqual(statuses, [404, 200, 404]);
});
test('une encre doit être achetée', async () => {
	await site.player('Bob');
	await send('#0#gratuit## #3#payant##');
	includes(await site.visit('Bob', 'pvmsg/1'), '<span class="color_0">gratuit</span> payant');
});

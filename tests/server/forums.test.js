import assert from 'node:assert/strict';
import { test } from 'node:test';
import { countUnread } from '../../server/game/messages.mjs';
import { countReports, logEntriesAbout } from '../../server/game/staff.mjs';
import { decode, excludes, includes } from '../support/markup.js';
import { idOf, openSite } from '../support/site.js';

const site = openSite({ CAFEJEUX_MODERATORS: idOf('Modo') });

const createThread = () => site.submit('Alice', 'forum/5/post', { title: 'Bonjour', content: 'Salut à tous !', submit: 'x' });
const reply = (name, content) => site.submit(name, 'forum/thread/1/reply', { content, submit: 'x' });

test("un sujet est montré avant d'être envoyé", async () => {
	const form = { title: 'Bonjour', content: '*Salut*' };
	includes(await site.submit('Alice', 'forum/5/post', { ...form, preview: 'Aperçu' }), '<strong>Salut</strong>');
	includes(await site.visit('Alice', 'forum/5'), 'Aucun sujet');
	assert.equal(await site.submit('Alice', 'forum/5/post', { ...form, submit: 'x' }), '<load>forum/thread/1</load>');
	includes(await site.visit('Bob', 'forum/5'), 'Bonjour');
	excludes(await site.visit('Bob', 'forum/2'), 'Bonjour');
});
test('le site retient ce que chacun a lu', async () => {
	await createThread();
	includes(await site.visit('Alice', 'forum/5'), 'treaded_true');
	includes(await site.visit('Bob', 'forum/5'), 'treaded_false');
	includes(await site.visit('Bob', 'forum'), 'readed_false');
	await site.visit('Bob', 'forum/thread/1');
	includes(await site.visit('Bob', 'forum/5'), 'treaded_true');
	excludes(await site.visit('Bob', 'forum'), 'readed_false');
	await reply('Bob', 'Merci');
	includes(await site.visit('Alice', 'forum/5'), 'treaded_false');
	await site.act('Alice', 'forum/readAll');
	includes(await site.visit('Alice', 'forum/5'), 'treaded_true');
});
test("un sujet s'ouvre à la première page non lue", async () => {
	await createThread();
	for (let i = 1; i <= 40; i++) {
		await reply('Alice', `Message ${i}`);
		await site.wait(20);
		if (i === 20) await site.visit('Bob', 'forum/thread/1?page=2');
	}
	includes(await site.visit('Bob', 'forum/thread/1'), 'Message 21');
	includes(await site.visit('Bob', 'forum/thread/1'), 'Message 40');
	includes(await site.visit('Bob', 'forum/thread/1?page=1'), 'Page 1 / 3');
});
test('sujets suivis', async () => {
	await createThread();
	await site.act('Bob', 'forum/thread/1/bookmark');
	includes(await site.visit('Bob', 'forum/bookmarks'), 'Bonjour');
	excludes(await site.visit('Alice', 'forum/bookmarks'), 'Bonjour');
	await site.act('Bob', 'forum/thread/1/unbookmark');
	excludes(await site.visit('Bob', 'forum/bookmarks'), 'Bonjour');
});
test('recherche', async () => {
	await createThread();
	const finds = async (search, themeId = 0) => decode(await site.submit('Bob', 'forum/search', { search, themeId })).includes('thread/1');
	const expected = {
		tous: true, SALUT: true, rien: false, 'rien tous': true, '+rien +tous': false, '+salut -tous': false,
		'"salut à tous"': true, '100%': false, '-rien': false, '': false,
	};
	for (const [search, isFound] of Object.entries(expected)) assert.equal(await finds(search), isFound, search);
	assert.equal(await finds('tous', 2), false, 'dans un autre forum');
});
test('les modérateurs gardent le forum en ordre, et eux seuls', async () => {
	await createThread();
	for (const path of ['forum/thread/1/pin', 'forum/thread/1/lock', 'forum/post/1/delete']) {
		assert.equal(await site.statusOf('Bob', 'POST', path), 404, path);
	}
	await site.act('Modo', 'forum/thread/1/pin');
	await site.act('Modo', 'forum/thread/1/lock');
	includes(await site.visit('Bob', 'forum/5'), 'Post-it');
	assert.equal(await reply('Bob', 'Merci'), '<load>forum/thread/1</load>');
	excludes(await site.visit('Bob', 'forum/thread/1'), 'Merci');
	await site.act('Bob', 'forum/post/1/report');
	includes(await site.visit('Modo', 'pvmsg/list'), 'Signalement');
	assert.equal(await site.act('Modo', 'forum/post/1/delete'), '<load>forum/5</load>');
	assert.equal(await site.statusOf('Bob', 'GET', 'forum/thread/1'), 404);
	assert.deepEqual((await logEntriesAbout(idOf('Alice'))).map(({ author, summary }) => [author, summary]), [
		['Modo', 'a supprimé un message du forum : Salut à tous !'],
		['Modo', 'a fermé le sujet « Bonjour »'],
		['Modo', 'a mis en post-it le sujet « Bonjour »'],
	]);
});
test('un joueur signale un message une fois', async () => {
	await createThread();
	await site.player('Modo');
	await site.act('Bob', 'forum/post/1/report');
	includes(await site.act('Bob', 'forum/post/1/report'), 'ont été prévenus');
	assert.equal(await countReports(), 1);
	assert.equal(await countUnread(idOf('Modo')), 1);
	await site.act('Carol', 'forum/post/1/report');
	assert.equal(await countReports(), 2);
});

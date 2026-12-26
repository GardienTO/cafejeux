import assert from 'node:assert/strict';
import { before, beforeEach, test } from 'node:test';
import { provider } from '../../server/controllers/etwin.mjs';
import { clock } from '../../server/core/clock.mjs';
import { format } from '../../server/core/text.mjs';
import { EtwinForumError, expireCopies, remote } from '../../server/game/etwin-forum.mjs';
import { fromHtml, toMarktwin } from '../../server/game/marktwin.mjs';
import { excludes, includes } from '../support/markup.js';
import { idOf, openSite } from '../support/site.js';

const SECTION = 'cafejeux_main';
const site = openSite({ CAFEJEUX_ETWIN_FORUM: SECTION, CAFEJEUX_MODERATORS: idOf('Modo') });

/** Le forum d'Eternaltwin : sujets de la section, du plus récent au plus ancien. */
let threads, sent, failure, ids;
const revisionOf = html => ({ count: 1, last: { id: `r${++ids}`, content: html === null ? null : { html } } });
const postOf = (name, html) => ({
	id: `p${++ids}`,
	ctime: new Date(clock.now()).toISOString(),
	author: { type: 'UserForumActor', user: { id: idOf(name), display_name: { current: { value: name } } } },
	revisions: revisionOf(html),
});
function open(title, name, html) {
	const thread = { id: `t${++ids}`, title, is_pinned: false, is_locked: false, section: { id: 's1', key: SECTION }, all: [postOf(name, html)] };
	threads.unshift(thread);
	return thread;
}
const slice = (items, query) => {
	const offset = Number(query.get('offset')), limit = Number(query.get('limit'));
	return { offset, limit, count: items.length, items: items.slice(offset, offset + limit) };
};
async function answer(path, { token = null, body } = {}) {
	if (failure) throw new EtwinForumError(failure);
	const [address, query] = path.split('?'), [kind, id] = address.split('/'), parameters = new URLSearchParams(query);
	if (body) {
		sent.push({ path, token, ...body });
		const name = token.slice('token-'.length);
		if (kind === 'sections') {
			const thread = open(body.title, name, `<p>${body.body}</p>`);
			return { ...thread, posts: { count: 1, items: thread.all } };
		}
		const post = postOf(name, `<p>${body.body}</p>`);
		threads.find(thread => thread.id === id).all.push(post);
		return post;
	}
	if (kind === 'sections') {
		return { threads: slice(threads.map(({ all, ...thread }) => ({ ...thread, posts: { count: all.length }, last_post: all.at(-1) })), parameters) };
	}
	const thread = threads.find(one => one.id === id);
	if (!thread) throw new EtwinForumError(404);
	return { ...thread, posts: slice(thread.all, parameters) };
}

before(() => {
	remote.ask = answer;
	provider.identify = async code => {
		const identity = JSON.parse(code);
		return { ...identity, forumToken: identity.name === 'Carol' ? null : `token-${identity.name}` };
	};
});
beforeEach(() => {
	[threads, sent, failure, ids] = [[], [], null, 0];
	expireCopies();
});
const visit = (name, path) => {
	expireCopies();
	return site.visit(name, path);
};
const write = (name, path, form) => site.submit(name, path, { ...form, submit: 'x' });

test("la connexion demande le droit d'écrire sur le forum", async () => {
	const { headers } = await site.guest().request('POST', 'oauth/start');
	includes(headers.get('Location'), 'scope=base%20forum%3Awrite');
});
test("les sujets d'Eternaltwin se lisent au Café", async () => {
	const thread = open('Bonjour', 'Zoé', '<p>Salut <strong>tous</strong></p>');
	const index = await visit('Alice', 'forum');
	includes(index, 'Le Café Jeux');
	includes(index, 'readed_false');
	excludes(index, 'Les tables', "cette section n'existe pas");
	assert.equal(await site.statusOf('Alice', 'GET', 'forum/2'), 404);
	includes(await visit('Alice', 'forum/5'), 'Zoé');
	const page = await visit('Alice', 'forum/thread/1');
	includes(page, 'Salut <strong>tous</strong>');
	includes(page, `https://eternaltwin.test/forum/threads/${thread.id}`);

	thread.all.push(postOf('Bob', '<p>Merci</p>'));
	await site.player('Bob');
	includes(await visit('Alice', 'forum/5'), 'treaded_false');
	includes(await visit('Alice', 'forum/thread/1'), 'user/2', "l'auteur est aussi un joueur d'ici");
});
test('les changements faits là-bas arrivent ici', async () => {
	const thread = open('Bonjour', 'Zoé', '<p>Premier</p>'), other = open('Autre', 'Zoé', '<p>Rien</p>');
	thread.all.push(postOf('Bob', '<p>Second</p>'));
	await visit('Alice', 'forum/5');
	thread.all[0].revisions = revisionOf('<p>Corrigé</p>');
	thread.all[1].revisions = revisionOf(null);
	const page = await visit('Alice', 'forum/thread/1');
	includes(page, 'Corrigé');
	excludes(page, 'Second', 'retiré par la modération');

	threads.splice(threads.indexOf(other), 1);
	Object.assign(thread, { is_pinned: true, is_locked: true, title: 'Bonsoir' });
	const list = await visit('Alice', 'forum/5');
	excludes(list, 'Autre');
	for (const text of ['Bonsoir', 'Post-it', 'Sujet verrouillé']) includes(list, text);
	assert.equal(await write('Alice', 'forum/thread/1/reply', { content: 'Trop tard' }), '<load>forum/thread/1</load>');
	assert.deepEqual(sent, []);
});
test('un joueur écrit en son nom, avec les codes du Café', async () => {
	const content = '*Salut* #2#tous## :sucre:';
	assert.equal(await write('Alice', 'forum/5/post', { title: 'Bonjour', content }), '<load>forum/thread/1</load>');
	assert.deepEqual(sent, [{ path: `sections/${SECTION}`, token: 'token-Alice', title: 'Bonjour', body: '**Salut** tous \\:sucre:' }]);
	const page = await visit('Bob', 'forum/thread/1');
	includes(page, '<strong>Salut</strong>');
	includes(page, 'icon_sucreroux.gif', "son texte d'ici est gardé");
	assert.equal(await write('Bob', 'forum/thread/1/reply', { content: 'Merci' }), '<load>forum/thread/1?page=1</load>');
	assert.deepEqual([threads[0].all.length, sent[1].token], [2, 'token-Bob']);
	includes(await visit('Alice', 'forum/thread/1'), 'Merci');
});
test('sans ce droit, il faut se reconnecter', async () => {
	open('Bonjour', 'Zoé', '<p>Salut</p>');
	includes(await visit('Carol', 'forum/5'), 'Bonjour', 'lire reste permis');
	for (const path of ['forum/5/post', 'forum/thread/1/reply']) includes(await site.visit('Carol', path), 'Se reconnecter');
});
test("une panne ou un refus d'Eternaltwin ne perd pas le message", async t => {
	open('Bonjour', 'Zoé', '<p>Salut</p>');
	await visit('Alice', 'forum/5');
	t.mock.method(console, 'error', () => {});
	for (const [status, expected] of [[0, 'ne répond pas'], [403, 'refuse ce message'], [401, 'reconnectez-vous']]) {
		failure = status || 503;
		includes(await visit('Alice', 'forum/thread/1'), 'Salut', 'la copie reste lisible');
		const page = await write('Alice', 'forum/thread/1/reply', { content: 'Mon texte' });
		includes(page, expected);
		includes(page, 'Mon texte');
	}
	includes(await site.visit('Alice', 'forum/thread/1/reply'), 'Se reconnecter', "ce droit ne valait plus rien");
});
test('un message envoyé dont la copie échoue ne part pas deux fois', async t => {
	t.mock.method(console, 'error', () => {});
	t.mock.method(remote, 'ask', async (path, options) => {
		if (!options?.body) throw new EtwinForumError(0);
		return answer(path, options);
	});
	assert.equal(await write('Alice', 'forum/5/post', { title: 'Bonjour', content: 'Salut' }), '<load>forum/5</load>');
	assert.equal(sent.length, 1);
});
test("un sujet d'Eternaltwin se modère là-bas", async () => {
	open('Bonjour', 'Zoé', '<p>Salut</p>');
	await visit('Modo', 'forum/5');
	excludes(await site.visit('Modo', 'forum/thread/1'), 'Supprimer');
	for (const path of ['forum/thread/1/pin', 'forum/post/1/delete']) assert.equal(await site.statusOf('Modo', 'POST', path), 404, path);
	includes(await site.visit('Modo', 'admin/moderation'), 'Zoé');
	includes(await site.act('Modo', 'admin/moderation/post/1/delete'), "forum d&#039;Eternaltwin");
});

test('codes du Café en Marktwin', () => {
	const expected = {
		'*gras* //italique// __souligné__': '**gras** _italique_ __souligné__',
		'===Titre===': '**Titre**',
		'[cite]Dit[/cite]Oui': '[quote]Dit[/quote]Oui',
		'[lien=https://a.test/b_c]ici[/lien]': 'ici (https://a.test/b\\_c)',
		'https://a.test/x//y//z': 'https://a.test/x//y//z',
		'un_mot [admin] `code` :lol:': 'un\\_mot \\[admin] \\`code\\` \\:lol:',
		'#3#rouge##': 'rouge',
	};
	for (const [code, marktwin] of Object.entries(expected)) assert.equal(toMarktwin(code), marktwin);
});
test("HTML d'Eternaltwin en codes du Café", () => {
	const expected = {
		'<p>Un<br>deux</p><p>trois &amp; &lt;b&gt;</p>': 'Un\ndeux\ntrois & <b>',
		'<strong>a</strong> <em>b</em> <u>c</u>': '*a* //b// __c__',
		'<blockquote>a<blockquote>b</blockquote></blockquote>': '[cite]a\nb[/cite]',
		'<a href="https://a.test/">ici</a> <a href="javascript:x">là</a>': '[lien=https://a.test/]ici[/lien] là',
		'<span class="mkt-icon mkt-icon-hordes-smile"></span>': ':)',
		'<script>x</script><b>non fermé': 'x*non fermé*',
		'#2#encre##': 'encre',
	};
	for (const [html, code] of Object.entries(expected)) assert.equal(fromHtml(html), code);
	excludes(format(fromHtml('<p>&lt;img src=x onerror=y&gt;</p>')), '<img src=x');
});

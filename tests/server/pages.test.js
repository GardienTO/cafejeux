import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { PUBLIC } from '../../server/config.mjs';
import { prototypes, releasedGames } from '../../server/game/games.mjs';
import { saveDisabledOptions } from '../../server/game/players.mjs';
import { excludes, includes } from '../support/markup.js';
import { AVATAR, idOf, openSite } from '../support/site.js';

const site = openSite();

test('un invité ne voit que les pages publiques', async () => {
	const guest = site.guest();
	for (const page of ['game', 'game/1', 'user/1', 'bank', 'group/my', 'user/avatar', 'user/drink', 'user/options']) {
		assert.equal(await guest.get(page), '<reboot/>', page);
	}
	assert.equal(await guest.post('user/sound?v=1'), '<reboot/>');
	includes(await guest.get('/'), 'action="/oauth/start"');
	includes(await guest.get('local/1'), 'Joueur 1');
});
test("un nouveau joueur choisit son avatar, puis sa boisson", async () => {
	const browser = site.guest();
	await browser.signIn('Alice');
	assert.equal(await browser.get('game'), '<load>user/avatar</load>');
	assert.equal((await browser.request('POST', 'user/avatar?gfx=1,2,3;gender=0')).status, 400);
	assert.equal(await browser.post(AVATAR), '<load>user/1</load>');
	assert.equal(await browser.get('user/1'), '<load>user/drink</load>');
	includes(await browser.post('user/drink?id=999'), 'drinkList');
	includes(await browser.post('user/drink?id=3'), 'drinkList', 'boisson à acheter');
	assert.equal(await browser.post('user/drink?id=1'), '<load>head</load><load>game</load>');
	includes(await browser.get('game'), 'gameBox');
	const head = await browser.get('head');
	await browser.post('user/drink?id=0');
	assert.equal(await browser.get('head'), head, "le premier choix l'emporte");
	await site.wait(86_400);
	assert.equal(await browser.get('game'), '<load>user/drink</load>', "jusqu'à minuit");
});
test('la première page est complète', async () => {
	const browser = site.guest();
	const guest = await browser.get('/');
	includes(guest, 'class="teaser"');
	includes(guest, 'ib_subscribe');
	await browser.signIn('Alice');
	includes(await browser.get('/'), 'animation="editor"');
	await browser.post(AVATAR);
	includes(await browser.get('/'), 'drinkList');
	await browser.post('user/drink?id=1');
	const page = await browser.get('/');
	includes(page, 'gameBox');
	includes(page, 'Alice');
	excludes(page, 'id="signIn"');
});
test('les modes sombres des navigateurs ne changent pas les couleurs', async () => {
	for (const page of ['/', 'local/1']) {
		const html = await site.guest().get(page);
		includes(html, '<meta name="darkreader-lock">');
		includes(html, 'content="only light"');
	}
});
test('pages des jeux', async () => {
	includes(await site.visit('Alice', 'game/7'), 'data-hint="Visez avec la souris');
	const page = await site.visit('Alice', 'game/1');
	excludes(page, 'data-hint', 'celui-ci dit quoi faire');
	includes(page, 'data-action="fullScreen"');
	includes(page, 'data-action="wide"');
	includes(await site.guest().get('local/1'), 'id="fullScreen"');
});
/** Toute autre page avec cet élément perdrait son adresse, et le joueur la quitterait en la rechargeant. */
test("seules les pages d'accueil vident l'historique", async () => {
	includes(await site.guest().get('static/present'), '<back></back>');
	includes(await site.visit('Alice', 'game'), '<back></back>');
	for (const page of ['static/present2', 'help', 'game/1', 'user/1', 'user/avatar', 'user/options', 'pvmsg']) {
		excludes(await site.visit('Alice', page), '<back></back>', page);
	}
});
test('les options décochées et le son arrivent au jeu', async () => {
	const local = async id => (await site.call('Alice', 'GET', `local/${id}`)).text;
	includes(await local(1), '"options":[]');
	await saveDisabledOptions(idOf('Alice'), ['4_1']);
	includes(await local(4), '"options":[true,false,true]');
	includes(await local(1), '"sound":false');
	await site.act('Alice', 'user/sound?v=1');
	includes(await local(1), '"sound":true');
});
test("les pages d'un jeu ne citent que des fichiers qui existent", async () => {
	let html = '';
	for (const page of ['/', 'user/drink', 'static/present', 'static/present2']) html += await site.visit('Alice', page);
	for (const { id } of releasedGames) html += await site.visit('Alice', `game/${id}`) + (await site.call('Alice', 'GET', `local/${id}`)).text;
	const files = new Set([...html.matchAll(/["'=]\/?((?:img|games|play|css|js|ctpl|animations)\/[\w./-]+\.\w+)/g)].map(([, file]) => file));
	assert.ok(files.size > 50, String(files.size));
	for (const file of files) assert.ok(existsSync(path.join(PUBLIC, file)), file);
});
test("les pages inconnues n'existent pas", async () => {
	for (const page of ['game/10', 'local/10', 'nothing', `game/${prototypes[0]?.id ?? 99}x`, 'toString', 'help/constructor', 'group/__proto__', 'game/99999999999']) {
		assert.equal(await site.statusOf('Alice', 'GET', page), 404, page);
	}
});
test('fichiers : pas de dossier, pas de fichier caché, images gardées une semaine', async () => {
	const ask = file => site.guest().request('GET', file);
	assert.equal((await ask('js/actions.js')).headers.get('Cache-Control'), 'no-cache');
	assert.equal((await ask('img/icons/small_fight.gif')).headers.get('Cache-Control'), 'max-age=604800');
	for (const file of ['js', 'js/', '.env', '../package.json', '%2e%2e/package.json', 'js/%2e%2e/%2e%2e/package.json']) {
		assert.equal((await ask(file)).status, 404, file);
	}
	const { headers } = await ask('/');
	assert.equal(headers.get('X-Content-Type-Options'), 'nosniff');
	includes(headers.get('Content-Security-Policy'), "script-src 'self'");
});
test("un envoi énorme est refusé, et une erreur ne montre rien", async t => {
	assert.equal((await site.call('Alice', 'POST', 'user/modifInfos', { body: 'a'.repeat(300_000) })).status, 413);
	const log = t.mock.method(console, 'error', () => {});
	const query = site.pool.query;
	site.pool.query = () => { throw new Error('secret'); };
	const { status, text } = await site.call('Alice', 'GET', 'game');
	site.pool.query = query;
	assert.deepEqual([status, text], [500, '']);
	assert.equal(log.mock.callCount(), 1);
});

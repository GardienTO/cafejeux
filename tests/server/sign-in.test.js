import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as db from '../../server/core/db.mjs';
import { excludes, includes } from '../support/markup.js';
import { idOf, openSite } from '../support/site.js';

const site = openSite();

const callback = async (browser, query) => browser.request('GET', `oauth/callback?${query}&state=${await browser.state()}`, { headers: {} });

test('chaque demande de connexion a son propre état', async () => {
	const browser = site.guest();
	const first = (await browser.request('POST', 'oauth/start')).headers.get('Location');
	const second = (await browser.request('POST', 'oauth/start')).headers.get('Location');
	assert.ok(first.startsWith('https://eternaltwin.test/oauth/authorize?response_type=code&client_id=cafejeux%40clients&'), first);
	includes(first, `redirect_uri=${encodeURIComponent('http://localhost:8080/oauth/callback')}`);
	assert.notEqual(first, second);
});
test('entrer change la session', async () => {
	const browser = site.guest();
	await browser.state();
	const before = browser.cookies.get('cafejeux');
	await browser.signIn('Alice');
	assert.notEqual(browser.cookies.get('cafejeux'), before);
	includes(await browser.get('head'), 'Alice');
	assert.equal(await db.count('SELECT COUNT(*) FROM session'), 1, "l'ancienne ne sert plus");
	excludes((await db.rows('SELECT id, data FROM session')).map(line => JSON.stringify(line)).join(), browser.cookies.get('cafejeux'));
});
test('le nom est mis à jour', async () => {
	const browser = site.guest();
	await browser.signIn('Alice');
	await browser.setUp();
	await browser.signIn('Alicia', idOf('Alice'));
	includes(await browser.get('head'), 'Alicia');
	includes(await browser.get('user/1'), 'Alicia', "l'avatar et la boisson doivent rester");
});
test('le nom est échappé partout', async () => {
	const browser = site.guest();
	await browser.signIn('<script>x</script>]]>');
	await browser.setUp();
	for (const path of ['', 'head', 'game', 'user/1', 'user/1/tip', 'local/1']) {
		const page = await browser.get(path);
		excludes(page, '<script>x', path);
		excludes(page, ']]>"', path);
	}
});
test('un état inconnu ou déjà servi est refusé', async () => {
	const browser = site.guest();
	const code = encodeURIComponent(JSON.stringify({ id: idOf('Alice'), name: 'Alice' }));
	const ask = async state => (await browser.request('GET', `oauth/callback?code=${code}&state=${state}`, { headers: {} })).status;
	assert.equal(await ask(''), 400);
	const state = await browser.state();
	assert.equal(await ask('bad'), 400);
	assert.equal(await ask(state), 400, "un état ne sert qu'une fois");
	assert.equal(await browser.get('game'), '<reboot/>');
	assert.equal(await ask(await browser.state()), 302);
	assert.notEqual(await browser.get('game'), '<reboot/>');
});
test('un refus du joueur ou une panne ne connectent personne', async t => {
	const browser = site.guest();
	assert.equal((await callback(browser, 'error=access_denied')).headers.get('Location'), '/?login=refused');
	t.mock.method(console, 'error', () => {});
	assert.equal((await callback(browser, 'code=wrong')).status, 502);
	assert.equal(await browser.get('game'), '<reboot/>');
});
for (const [refusal, expected] of [['Q1012', 'conditions'], ['Q1013', 'banni'], ['Q1014', 'e-mail']]) {
	test(`un refus d'Eternaltwin est expliqué : ${refusal}`, async () => {
		const browser = site.guest();
		const { status, text } = await callback(browser, `code=${encodeURIComponent(JSON.stringify({ refusal }))}`);
		assert.equal(status, 403);
		includes(text, expected);
		assert.equal(await browser.get('game'), '<reboot/>');
	});
}
test('sortir', async () => {
	const browser = site.guest();
	await browser.signIn('Alice');
	await browser.setUp();
	const cookies = new Map(browser.cookies);
	assert.equal(await browser.post('user/logout'), '<reboot/>');
	assert.equal(await browser.get('user/1'), '<reboot/>');
	browser.cookies = cookies;
	assert.equal(await browser.get('user/1'), '<reboot/>', "l'ancien jeton ne sert plus");
});
test("après un jour sans visite, il faut entrer de nouveau", async () => {
	const browser = site.guest();
	await browser.signIn('Alice');
	const later = hours => site.moveClock(Date.parse('2026-01-10T12:00:00+01:00') + hours * 3_600_000);
	later(23);
	includes(await browser.get('head'), 'Alice');
	later(46);
	includes(await browser.get('head'), 'Alice', 'la visite a prolongé la session');
	later(71);
	excludes(await browser.get('head'), 'Alice');
});
test("les demandes des autres sites sont refusées", async () => {
	const browser = site.guest();
	await browser.signIn('Alice');
	await browser.setUp();
	const status = async (method, path, headers) => (await browser.request(method, path, { headers })).status;
	for (const headers of [{ 'Sec-Fetch-Site': 'cross-site' }, { 'Sec-Fetch-Site': 'same-site' }]) {
		assert.equal(await status('GET', 'user/options', headers), 403);
		assert.equal(await status('POST', 'user/logout', headers), 403);
	}
	for (const headers of [{}, { Origin: 'https://evil.test' }, { 'Sec-Fetch-Site': 'none' }]) assert.equal(await status('POST', 'user/options', headers), 403);
	assert.equal(await status('GET', '/', { 'Sec-Fetch-Site': 'cross-site' }), 200);
	assert.equal(await status('GET', 'user/logout'), 404, 'un lien ne déconnecte pas');
	includes(await browser.get('head'), 'Alice', 'toujours là');
});

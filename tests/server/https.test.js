import assert from 'node:assert/strict';
import { test } from 'node:test';
import { includes } from '../support/markup.js';
import { openSite } from '../support/site.js';

const site = openSite({ SELF_URL: 'https://cafejeux.test', ETERNALTWIN_CLIENT_SECRET: 'secret' });

test('en https, le jeton de session ne va que sur ce site', async () => {
	const [cookie] = (await site.guest().request('POST', 'oauth/start')).headers.getSetCookie();
	assert.match(cookie, /^__Host-cafejeux=[0-9a-f]{64}; Path=\/; HttpOnly; Secure; SameSite=Lax$/);
	const browser = site.guest();
	await browser.signIn('Alice');
	includes(await browser.get('head'), 'Alice');
});
test("sans Sec-Fetch-Site, l'origine doit être celle du site", async () => {
	const status = async Origin => (await site.guest().request('POST', 'oauth/start', { headers: { Origin } })).status;
	assert.equal(await status('https://cafejeux.test'), 302);
	assert.equal(await status('http://cafejeux.test'), 403);
	assert.equal(await status('https://evil.test'), 403);
});
test("les formulaires ne vont qu'au site et à Eternaltwin", async () => {
	const { headers } = await site.guest().request('GET', '');
	includes(headers.get('Content-Security-Policy'), "form-action 'self' https://eternaltwin.test;");
});

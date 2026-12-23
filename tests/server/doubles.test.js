import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as db from '../../server/core/db.mjs';
import { networkOf } from '../../server/game/traces.mjs';
import { excludes, includes } from '../support/markup.js';
import { idOf, openSite } from '../support/site.js';

const site = openSite({ CAFEJEUX_ADMINISTRATORS: idOf('Admin') });
const AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/130.0 Safari/537.36';

async function enter(browser, name, address) {
	await browser.signIn(name);
	await browser.request('GET', '', { headers: { 'X-Forwarded-For': address, 'User-Agent': AGENT } });
}
/** Les deux parties de la page. */
const report = async () => (await site.visit('Admin', 'admin/doubles')).split('réseau</h2>');

test('deux comptes du même navigateur sont réunis', async () => {
	const shared = site.guest();
	await enter(shared, 'Bob', '203.0.113.1');
	const device = shared.cookies.get('cafejeux-device');
	await enter(shared, 'Carol', '203.0.113.2');
	await enter(site.guest(), 'Dave', '203.0.113.3');
	assert.equal(shared.cookies.get('cafejeux-device'), device);
	const [devices, networks] = await report();
	for (const text of ['Bob', 'Carol', '2 comptes', 'Chrome, Windows']) includes(devices, text);
	excludes(devices, 'Dave');
	includes(networks, 'Aucun.');
	excludes(JSON.stringify(await db.rows('SELECT * FROM player_trace')), device, 'la base ne garde que son empreinte');
});
test('deux comptes du même réseau sont réunis', async () => {
	await enter(site.guest(), 'Bob', '203.0.113.9, 198.51.100.7');
	await enter(site.guest(), 'Carol', '198.51.100.7');
	const [devices, networks] = await report();
	includes(devices, 'Aucun.');
	for (const text of ['198.51.100.7 : 2 comptes', 'Bob', 'Carol']) includes(networks, text);
	excludes(networks, '203.0.113.9', 'le début est écrit par le navigateur');
});
test('un réseau de beaucoup de comptes est seulement compté', async () => {
	for (let i = 0; i < 9; i++) await enter(site.guest(), `Joueur ${i}`, '198.51.100.7');
	const [, networks] = await report();
	includes(networks, '9 comptes');
	excludes(networks, 'Joueur 1');
});
test('les traces sont oubliées après 90 jours', async () => {
	await enter(site.guest(), 'Bob', '198.51.100.7');
	await site.wait(91 * 86_400);
	await enter(site.guest(), 'Carol', '198.51.100.7');
	assert.equal(await db.count('SELECT COUNT(*) FROM player_trace'), 1);
});
test('réseau d\'une adresse', () => {
	for (const [address, network] of [
		['192.0.2.1', '192.0.2.1'], ['::ffff:192.0.2.1', '192.0.2.1'], ['2001:db8:1:2::9', '2001:db8:1:2::/64'], ['2001:0db8:1:2:a:b:c:d', '2001:db8:1:2::/64'],
		['127.0.0.1', ''], ['::ffff:127.0.0.1', ''], ['::1', ''], [undefined, ''],
	]) assert.equal(networkOf(address), network, address);
});
test("revenir sur la page n'écrit rien de plus", async () => {
	const browser = site.guest(), changesOf = async address => {
		const before = site.pool.changes;
		await browser.request('GET', '', { headers: { 'X-Forwarded-For': address } });
		return site.pool.changes - before;
	};
	await enter(browser, 'Bob', '198.51.100.7');
	const usual = await changesOf('198.51.100.7');
	assert.equal(await changesOf('198.51.100.7'), usual);
	assert.equal(await changesOf('203.0.113.5'), usual + 2, 'un autre réseau : la trace et la session');
	assert.equal(await db.count('SELECT COUNT(*) FROM player_trace'), 2);
});

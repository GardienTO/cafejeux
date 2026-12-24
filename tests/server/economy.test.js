import assert from 'node:assert/strict';
import { test } from 'node:test';
import { earnCaps, payGame } from '../../server/game/purses.mjs';
import { saveSetting } from '../../server/game/settings.mjs';
import { excludes, includes } from '../support/markup.js';
import { idOf, openSite } from '../support/site.js';

const DAY = 86_400;
const site = openSite();

async function startDuel() {
	await site.act('Alice', 'duel/search/5');
	return (await site.json('Bob', 'POST', 'duel/search/5')).duel;
}

test('la banque offre une tournée par jour', async () => {
	await site.act('Alice', 'bank/take');
	await site.act('Alice', 'bank/take');
	assert.equal((await site.purse('Alice')).boughtSugar, 20);
	await site.wait(DAY);
	await site.act('Alice', 'user/drink?id=0');
	await site.act('Alice', 'bank/take');
	assert.equal((await site.purse('Alice')).boughtSugar, 40);
});
test('deux clics au même moment donnent une tournée', async () => {
	await site.player('Alice');
	await Promise.all(Array.from({ length: 4 }, () => site.call('Alice', 'POST', 'bank/take')));
	assert.equal((await site.purse('Alice')).boughtSugar, 20);
});
test('un parrain reçoit sa part', async () => {
	const browser = site.guest();
	await browser.get(`?ref=${await site.number('Alice')}`);
	await browser.signIn('Bob');
	await browser.setUp();
	await browser.post('bank/take');
	assert.equal((await site.purse('Alice')).boughtSugar, 3);
	includes(await site.visit('Alice', 'pvmsg/list'), 'Un nouveau filleul');
	includes(await site.visit('Alice', 'user/sponsorList'), 'Bob');
});
test('une partie coûte un sucre à chaque joueur', async () => {
	await site.act('Alice', 'duel/search/5');
	assert.equal((await site.purse('Alice')).freeSugar, 3, 'chercher est gratuit');
	await site.act('Bob', 'duel/search/5');
	for (const name of ['Alice', 'Bob']) assert.equal((await site.purse(name)).freeSugar, 2);
});
test('une partie annulée est remboursée', async () => {
	const { id } = await startDuel();
	await site.wait(62);
	await site.call('Bob', 'GET', `duel/${id}?from=0`);
	for (const name of ['Alice', 'Bob']) assert.equal((await site.purse(name)).freeSugar, 3);
});
test('sans sucre, pas de partie', async () => {
	await site.player('Alice');
	for (let i = 0; i < 3; i++) await payGame(idOf('Alice'));
	assert.equal(await site.statusOf('Alice', 'POST', 'duel/search/5'), 402);
});
test('la boutique demande des caps', async () => {
	assert.equal(await site.act('Alice', 'shop/1/buy'), '<load>shop/1</load>');
	assert.equal((await site.purse('Alice')).caps, 0);
	await earnCaps(idOf('Alice'), 1000);
	await site.act('Alice', 'shop/1/buy');
	const { caps } = await site.purse('Alice');
	assert.ok(caps < 1000);
	await site.act('Alice', 'shop/1/buy');
	assert.equal((await site.purse('Alice')).caps, caps, "une encre ne s'achète qu'une fois");
});
test('un joueur offre des sucres à un autre', async () => {
	await site.act('Alice', 'bank/take');
	const path = `user/${await site.number('Bob')}/giveMoney`;
	for (const qty of ['0', '-5', '21', 'abc']) {
		await site.submit('Alice', path, { qty });
		assert.equal((await site.purse('Alice')).boughtSugar, 20, qty);
	}
	await site.submit('Alice', path, { qty: 15 });
	assert.equal((await site.purse('Alice')).boughtSugar, 5);
	assert.equal((await site.purse('Bob')).boughtSugar, 15);
	includes(await site.visit('Bob', 'pvmsg/list'), 'Un cadeau pour vous');
});
test("un joueur bloqué n'offre rien", async () => {
	await site.act('Alice', 'bank/take');
	await site.act('Bob', `user/${await site.number('Alice')}/addBlackContact`);
	includes(await site.submit('Alice', `user/${await site.number('Bob')}/giveMoney`, { qty: 5 }), 'ne peut pas recevoir');
	assert.equal((await site.purse('Alice')).boughtSugar, 20);
	excludes(await site.visit('Bob', 'pvmsg/list'), 'Un cadeau pour vous');
});
test('la première victoire est récompensée', async () => {
	const { id, names: [first] } = await startDuel();
	await site.call(first, 'POST', `duel/${id}/messages/0`, { body: '[0,[["init",["Init",0],null]]]' });
	await site.wait(40);
	await site.call('Bob', 'POST', `duel/${id}/leave`);
	assert.equal((await site.purse('Alice')).caps, 6, 'un pour la victoire, cinq pour la première');
	assert.equal((await site.purse('Bob')).caps, 0);
	includes(await site.visit('Alice', 'pvmsg/list'), 'Bravo pour cette victoire');
	includes(await site.visit('Bob', 'game/5/ranking'), 'Alice');
});
test("un compte trop récent n'offre pas de sucre", async () => {
	await saveSetting('gift_days', 7);
	await site.act('Alice', 'bank/take');
	const path = `user/${await site.number('Bob')}/giveMoney`;
	const page = await site.visit('Alice', path);
	includes(page, 'trop récent');
	excludes(page, '<form');
	includes(await site.submit('Alice', path, { qty: 5 }), 'trop récent');
	assert.equal((await site.purse('Bob')).boughtSugar, 0);
	await site.wait(7 * DAY);
	await site.act('Alice', 'user/drink?id=0');
	includes(await site.visit('Alice', path), '<form');
	includes(await site.submit('Alice', path, { qty: 5 }), 'Quelle générosité');
	assert.equal((await site.purse('Bob')).boughtSugar, 5);
});

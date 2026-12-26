import assert from 'node:assert/strict';
import { test } from 'node:test';
import { payGame } from '../../server/game/purses.mjs';
import { includes } from '../support/markup.js';
import { idOf, openSite } from '../support/site.js';
import { createTableOf } from '../support/tables.js';

const site = openSite();

const send = async (from, to, { table = 0, game = 5 } = {}) => site.submit(from, 'defy/new', { to: await site.number(to), game, table });
async function challenge(from, to) {
	await site.news(to);
	assert.equal(await send(from, to), '<load>defy</load>');
	return (await site.news(to)).challenges[0].id;
}
const join = async (name, game) => (await site.json(name, 'POST', `duel/search/${game}`)).duel;

test('un défi accepté commence la partie des deux joueurs', async () => {
	const id = await challenge('Alice', 'Bob');
	const [{ name, table }] = (await site.news('Bob')).challenges;
	assert.deepEqual([name, table], ['Alice', null]);
	includes(await site.visit('Bob', 'defy'), 'Alice');
	assert.equal(await site.act('Bob', `defy/${id}/accept`), '<load>game/5</load>');
	const { duel } = await site.news('Alice');
	assert.deepEqual([duel.accepted, duel.game], ['Bob', 5]);
	assert.deepEqual((await site.news('Bob')).challenges, []);
	assert.equal((await join('Alice', 5)).id, duel.id);
	assert.equal((await join('Bob', 5)).id, duel.id);
	assert.equal((await site.news('Alice')).duel, null, 'Alice est là');
});
test('un refus est lu une fois', async () => {
	const id = await challenge('Alice', 'Bob');
	await site.submit('Bob', `defy/${id}/refuse`, { reason: 'Plus tard' });
	assert.deepEqual((await site.news('Alice')).refusal, { name: 'Bob', reason: 'Plus tard' });
	assert.equal((await site.news('Alice')).refusal, null);
});
test("seul l'adversaire répond", async () => {
	const id = await challenge('Alice', 'Bob');
	assert.equal(await site.statusOf('Alice', 'POST', `defy/${id}/accept`), 404);
	assert.equal(await site.statusOf('Carol', 'POST', `defy/${id}/refuse`), 404);
});
test("un défi s'annule, ou s'oublie", async () => {
	const id = await challenge('Alice', 'Bob');
	assert.equal((await site.news('Alice')).sent, id);
	await site.act('Alice', 'defy/cancel');
	assert.deepEqual((await site.news('Bob')).challenges, []);
	assert.equal((await site.news('Alice')).sent, null);
	await challenge('Alice', 'Bob');
	await site.wait(121);
	assert.deepEqual((await site.news('Bob')).challenges, []);
});
test("on ne défie qu'un joueur disponible", async () => {
	await site.news('Bob');
	await site.wait(60);
	includes(await send('Alice', 'Bob'), 'pas disponible', 'Bob est parti');
	await site.news('Bob');
	await site.act('Bob', `user/${await site.number('Alice')}/addBlackContact`);
	includes(await send('Alice', 'Bob'), 'ne peut pas recevoir');
	includes(await send('Alice', 'Alice'), 'vous-même');
});
async function playFriendly() {
	await site.act('Bob', `defy/${await challenge('Alice', 'Bob')}/accept`);
	const duel = await join('Alice', 5);
	await join('Bob', 5);
	return duel;
}
async function finish({ id }) {
	await site.call('Alice', 'POST', `duel/${id}/claim/won`);
	await site.call('Bob', 'POST', `duel/${id}/claim/not-won`);
}
test('un match amical fini, un joueur propose la revanche', async () => {
	const duel = await playFriendly(), path = `defy/rematch/${duel.id}`;
	assert.deepEqual([duel.kind, duel.table], ['friendly', null]);
	await site.news('Alice');
	includes(await site.act('Bob', path), 'pas disponible', 'la partie continue');
	await finish(duel);
	assert.equal(await site.statusOf('Carol', 'POST', path), 404);
	assert.equal(await site.act('Bob', path), '<load>defy</load>');
	const [{ id, name }] = (await site.news('Alice')).challenges;
	assert.equal(name, 'Bob');
	assert.equal(await site.act('Alice', `defy/${id}/accept`), '<load>game/5</load>');
	assert.notEqual((await join('Bob', 5)).id, duel.id);
});
test("pas de revanche après une partie au bar", async () => {
	await join('Alice', 5);
	const duel = await join('Bob', 5);
	assert.equal(duel.kind, 'bar');
	await finish(duel);
	assert.equal(await site.statusOf('Bob', 'POST', `defy/rematch/${duel.id}`), 404);
});
test('chaque joueur paie son sucre', async () => {
	const id = await challenge('Alice', 'Bob');
	while (await payGame(idOf('Bob')) !== null);
	includes(await site.act('Bob', `defy/${id}/accept`), "n'a plus de sucre");
	assert.equal((await site.news('Alice')).duel, null);
});
test("la partie d'une table compte pour son classement", async () => {
	const { id, addMember } = await createTableOf(site, 'Alice', { games: [5] });
	await site.news('Bob');
	includes(await send('Alice', 'Bob', { table: id }), 'pas tous les deux');
	await addMember('Bob');
	includes(await site.visit('Alice', `defy/new?to=${await site.number('Bob')}`), 'Ma table');
	includes(await send('Alice', 'Bob', { table: id, game: 6 }), 'ne compte pas');
	includes(await send('Alice', 'Bob', { table: 99 }), 'pas tous les deux', "elle n'existe pas");
	assert.equal(await send('Alice', 'Bob', { table: id }), '<load>defy</load>');
	const [{ id: challengeId, table }] = (await site.news('Bob')).challenges;
	assert.equal(table, 'Ma table');
	await site.act('Bob', `defy/${challengeId}/accept`);
	const duel = await join('Alice', 5);
	await join('Bob', 5);
	assert.deepEqual([duel.kind, duel.table], ['table', id]);
	await finish(duel);
	assert.match(await site.visit('Alice', `group/${id}/ranking`), /Alice[^]*<strong>3<\/strong>/);
	includes(await site.visit('Bob', `group/${id}/partyHistory`), 'Alice');
});

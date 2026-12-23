import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as db from '../../server/core/db.mjs';
import { tableTallies } from '../../server/game/duels.mjs';
import { postsOf, threadOfTable } from '../../server/game/forums.mjs';
import { addFurniture, furnitureOf } from '../../server/game/furniture.mjs';
import { receivedMessages } from '../../server/game/messages.mjs';
import { earnSugar } from '../../server/game/purses.mjs';
import { decodeRoom, encodeRoom } from '../../server/game/room-codec.mjs';
import { itemsOfType } from '../../server/game/shop.mjs';
import { checkLogo, createTable, findTable } from '../../server/game/tables.mjs';
import { excludes, includes } from '../support/markup.js';
import { AVATAR, idOf, openSite } from '../support/site.js';

const site = openSite();
const MODEL = Number(itemsOfType('Furniture')[0].target);

const earn = async (name, amount) => earnSugar((await site.player(name)).id, amount);
/** Avec les pages du site, comme un joueur. Rend l'id de la table. */
async function open(owner, ...members) {
	await earn(owner, 30);
	const answer = await site.submit(owner, 'group/create', { name: 'Ma table', game_5: 1, game_6: 1 });
	const [, id] = /group\/(\d+)<\/load>$/.exec(answer);
	for (const member of members) {
		await site.act(member, `group/${id}/join`);
		await site.act(owner, `group/${id}/accept?id=${await site.number(member)}`);
	}
	return Number(id);
}
const countLetters = async (name, kind) => (await receivedMessages((await site.player(name)).id, 1)).filter(message => message.kind === kind).length;
const lastPost = async id => (await postsOf((await threadOfTable(id, idOf('Alice'))).id, 1, true))[0].id;
async function giveFurniture(name) {
	const { id } = await site.player(name);
	await addFurniture(id, MODEL);
	return (await furnitureOf(id))[0].id;
}
const roomWith = piece => encodeRoom([{ _dbid: piece, _x: 100, _y: 100, _fl: 0, _id: MODEL }]);

test('ouvrir une table coûte des sucres roux', async () => {
	includes(await site.visit('Alice', 'group/create'), 'coûte');
	includes(await site.submit('Alice', 'group/create', { name: 'Ma table', game_5: 1 }), 'pas assez');
	const { name, games } = await findTable(await open('Alice'));
	assert.equal(name, 'Ma table');
	assert.deepEqual(games, [5, 6]);
	assert.equal((await site.purse('Alice')).boughtSugar, 0);
	includes(await site.visit('Alice', 'head'), 'Ma table');
});
test('il lui faut un nom et un jeu', async () => {
	await earn('Alice', 30);
	const html = await site.submit('Alice', 'group/create', { name: 'a' });
	includes(html, 'au moins 3 caractères');
	includes(html, 'au moins un jeu');
	assert.equal((await site.purse('Alice')).boughtSugar, 30);
});
test('le propriétaire accepte les nouveaux', async () => {
	const id = await open('Alice');
	includes(await site.act('Bob', `group/${id}/join`), 'candidature a été envoyée');
	assert.equal(await site.statusOf('Bob', 'GET', `group/${id}/chat`), 403, 'pas encore accepté');
	assert.equal(await site.statusOf('Bob', 'GET', `group/${id}/recruit`), 403);
	assert.equal(await countLetters('Alice', 'application'), 1);
	includes(await site.visit('Alice', `group/${id}/recruit`), 'Bob');
	await site.act('Alice', `group/${id}/accept?id=${await site.number('Bob')}`);
	assert.equal(await site.statusOf('Bob', 'GET', `group/${id}/chat`), 200);
	assert.equal(await countLetters('Bob', 'accepted'), 1);
});
test('un joueur refusé peut redemander', async () => {
	const id = await open('Alice');
	await site.act('Bob', `group/${id}/join`);
	await site.act('Alice', `group/${id}/refuse?id=${await site.number('Bob')}`);
	includes(await site.visit('Bob', `group/${id}/join`), 'sur le point de rejoindre');
});
test("un joueur bloqué ne peut pas rejoindre", async () => {
	const id = await open('Alice');
	await site.act('Alice', `group/${id}/autoAccept?v=true`);
	await site.act('Alice', `user/${await site.number('Bob')}/addBlackContact`);
	includes(await site.visit('Bob', `group/${id}/join`), 'ne pouvez pas rejoindre');
	includes(await site.act('Bob', `group/${id}/join`), 'ne pouvez pas rejoindre');
	assert.equal(await site.statusOf('Bob', 'GET', `group/${id}/chat`), 403);
	assert.equal(await countLetters('Alice', 'application'), 0);
});
test("personne n'a plus de huit tables", async () => {
	for (let i = 0; i < 8; i++) await open('Alice');
	await earn('Alice', 500);
	const before = await site.purse('Alice');
	assert.equal(await createTable(idOf('Alice'), { name: 'Encore', description: '', games: [5], acceptsEverybody: false }), null);
	assert.deepEqual(await site.purse('Alice'), before);
});
test('une table peut accepter tout le monde', async () => {
	const id = await open('Alice');
	await site.act('Alice', `group/${id}/autoAccept?v=true`);
	assert.equal(await site.act('Bob', `group/${id}/join`), `<load>head</load><load>group/${id}</load>`);
});
for (const [path, right, method] of [
	['editDescription', 'EditDescription', 'POST'], ['autoAccept?v=true', 'ConfirmMember', 'POST'], ['ad', 'PostAd', 'GET'],
]) {
	test(`il faut un droit : ${right}`, async () => {
		const id = await open('Alice', 'Bob');
		const ask = () => site.statusOf('Bob', method, `group/${id}/${path}`);
		const give = `group/${id}/auth?id=${await site.number('Bob')};auth=${right}`;
		assert.equal(await ask(), 403);
		assert.equal(await site.statusOf('Bob', 'POST', `${give};v=true`), 403);
		includes(await site.act('Alice', `${give};v=true`), `small_r_${right}`);
		assert.equal(await ask(), 200);
		await site.act('Alice', `${give};v=false`);
		assert.equal(await ask(), 403);
	});
}
test("les membres peuvent être exclus, pas le propriétaire", async () => {
	const id = await open('Alice', 'Bob');
	await site.act('Alice', `group/${id}/kick?id=${await site.number('Alice')}`);
	assert.equal(await site.statusOf('Alice', 'GET', `group/${id}/chat`), 200);
	await site.act('Alice', `group/${id}/kick?id=${await site.number('Bob')}`);
	assert.equal(await site.statusOf('Bob', 'GET', `group/${id}/chat`), 403);
});
test('seul le propriétaire supprime une table', async () => {
	const id = await open('Alice', 'Bob');
	assert.equal(await site.statusOf('Bob', 'GET', `group/${id}/delete`), 403);
	assert.equal(await site.statusOf('Bob', 'POST', `group/${id}/delete`), 403);
	await site.visit('Alice', `group/${id}/delete`);
	assert.ok(await findTable(id), "une question est posée d'abord");
	await site.act('Alice', `group/${id}/delete`);
	assert.equal(await findTable(id), null);
});
test('la présentation compte les femmes et les hommes', async () => {
	const id = await open('Alice', 'Bob', 'Carol');
	await site.act('Alice', AVATAR.replace('gender=0', 'gender=1'));
	assert.match(
		await site.visit('Bob', `group/${id}/description`),
		/3 membres\s+<em>\(<img [^>]*small_female\.gif"\/>33%, <img [^>]*small_male\.gif"\/>67%\)<\/em>/,
	);
});
test('la présentation est mise en forme', async () => {
	const id = await open('Alice');
	await site.submit('Alice', `group/${id}/editDescription`, { description: '*Salut* <b>', logo: 'https://example.org/a.png' });
	includes(await site.visit('Bob', `group/${id}/description`), '<strong>Salut</strong> &lt;b&gt;');
	includes(await site.visit('Bob', `group/${id}`), 'https://example.org/a.png');
	await site.submit('Alice', `group/${id}/editDescription`, { description: '', logo: 'javascript:alert(1)' });
	excludes(await site.visit('Bob', `group/${id}`), 'javascript:');
});
test("un logo vient d'un autre site", () => {
	const ours = 'https://cafejeux.test';
	for (const address of [
		'javascript:alert(1)', 'http://example.org/a.png', 'https://CafeJeux.test/user/avatar', 'https://cafejeux.test.:443/user/avatar',
		'https:///cafejeux.test/user/avatar', 'https://cafejeux.test\\user/avatar', 'https://a@cafejeux.test/user/avatar',
		'https://cafejeux%2Etest/user/avatar',
	]) assert.equal(checkLogo(address, ours), '', address);
	const other = 'https://example.org:8443/a.png?b=1&c=2';
	assert.equal(checkLogo(other, ours), other);
});
test('une invitation est une lettre', async () => {
	const id = await open('Alice');
	const invite = name => site.submit('Alice', `group/${id}/invite`, { name });
	includes(await invite('Nobody'), 'existe pas');
	await site.player('Bob');
	includes(await invite('Bob'), 'envoyée à Bob');
	assert.equal(await countLetters('Bob', 'invitation'), 1);
	includes(await invite('Alice'), 'déjà partie');
});
test('une annonce est payée, et dure une semaine', async () => {
	const id = await open('Alice');
	includes(await site.submit('Alice', `group/${id}/ad`, { content: 'Venez !' }), 'pas assez');
	excludes(await site.visit('Bob', 'group'), 'Venez !');
	await earn('Alice', 5);
	await site.submit('Alice', `group/${id}/ad`, { content: 'Venez !' });
	assert.equal((await site.purse('Alice')).boughtSugar, 1);
	includes(await site.visit('Bob', 'group'), 'Venez !');
	await site.wait(8 * 86_400);
	await site.act('Bob', 'user/drink?id=0');
	const page = await site.visit('Bob', 'group');
	includes(page, '<fill');
	excludes(page, 'Venez !');
});
test('une table pleine le dit dans son annonce', async () => {
	const id = await open('Alice');
	await earn('Alice', 5);
	await site.submit('Alice', `group/${id}/ad`, { content: 'Venez !' });
	excludes(await site.visit('Bob', 'group'), 'small_table_full');
	await db.run(`INSERT INTO player (id, display_name, created_at, last_sign_in_at) SELECT 'p' || n, 'Joueur ' || n, 0, 0 FROM generate_series(2, 60) n`);
	await db.run(`INSERT INTO table_member (table_id, player_id, joined_at) SELECT :id, 'p' || n, 0 FROM generate_series(2, 60) n`, { id });
	includes(await site.visit('Bob', 'group'), 'small_table_full');
	excludes(await site.act('Bob', `group/${id}/join`), 'candidature a été envoyée');
});
test('le forum est privé', async () => {
	const id = await open('Alice', 'Bob');
	assert.equal(await site.statusOf('Carol', 'GET', `group/${id}/forum`), 403);
	assert.equal(await site.statusOf('Carol', 'POST', `group/${id}/post`, { message: 'Coucou' }), 403);
	await site.submit('Bob', `group/${id}/post`, { message: 'Coucou' });
	includes(await site.visit('Alice', `group/${id}`), '(1<img alt="" src="img/icons/anim_small_post.gif"');
	includes(await site.visit('Alice', `group/${id}/forum`), 'Coucou');
	excludes(await site.visit('Alice', `group/${id}`), 'anim_small_post');
});
test("un message n'est pas supprimé par n'importe qui", async () => {
	const id = await open('Alice', 'Bob', 'Carol');
	await site.submit('Bob', `group/${id}/post`, { message: 'Coucou' });
	const path = `group/${id}/deletePost?id=${await lastPost(id)}`;
	assert.equal(await site.statusOf('Carol', 'POST', path), 404);
	assert.equal(await site.statusOf('Bob', 'POST', path), 200, 'son propre message');
	excludes(await site.visit('Alice', `group/${id}/forum`), 'Coucou');
});
test("un message ne se supprime pas depuis une autre table", async () => {
	const first = await open('Alice', 'Bob');
	await site.submit('Bob', `group/${first}/post`, { message: 'Coucou' });
	const second = await open('Carol');
	assert.equal(await site.statusOf('Carol', 'POST', `group/${second}/deletePost?id=${await lastPost(first)}`), 404);
});
test('le propriétaire place les meubles', async () => {
	const id = await open('Alice', 'Bob');
	const raw = roomWith(await giveFurniture('Bob'));
	assert.equal(await site.statusOf('Bob', 'POST', `group/${id}/editRoom`, { raw }), 403);
	assert.equal((await site.call('Alice', 'POST', `group/${id}/editRoom`, { form: { raw } })).text, 'ok');
	assert.equal((await findTable(id)).room, raw);
	includes(await site.visit('Bob', `group/${id}/chat`), raw);
	// Les meubles partent avec celui qui les a apportés.
	await site.act('Bob', `group/${id}/part`);
	assert.deepEqual(decodeRoom((await findTable(id)).room), []);
});
test('les meubles des autres ne servent pas', async () => {
	const id = await open('Alice');
	const raw = roomWith(await giveFurniture('Carol'));
	assert.equal(await site.statusOf('Alice', 'POST', `group/${id}/editRoom`, { raw }), 400);
	assert.equal(await site.statusOf('Alice', 'POST', `group/${id}/editRoom`, { raw: 'abc' }), 400);
});
test('le classement compte les parties de la table', async () => {
	const [alice, bob, carol] = ['Alice', 'Bob', 'Carol'].map(idOf);
	for (const name of ['Alice', 'Bob', 'Carol']) await site.player(name);
	const duels = [
		// Table, joueurs, fin, gagnant, raison
		[1, alice, bob, 100, 1, 'finished'],
		[1, bob, alice, 101, 2, 'timeout'],
		[1, carol, alice, 102, null, 'finished'],
		[1, bob, carol, 103, null, 'disputed'],
		[1, bob, carol, 104, null, 'cancelled'],
		[1, bob, carol, 50, 1, 'finished'],
		[2, bob, carol, 105, 1, 'finished'],
		[1, bob, carol, null, null, null],
	];
	for (const [i, [table, first, second, end, winner, reason]] of duels.entries()) {
		await db.run(
			`INSERT INTO duel (id, game_id, kind, table_id, player1_id, player2_id, created_at, time1, time2, ended_at, winner, end_reason)
			 VALUES (:id, 5, 'table', :table, :first, :second, 0, 0, 0, :end, :winner, :reason)`,
			{ id: String(i).padStart(32, '0'), table, first, second, end, winner, reason },
		);
	}
	assert.deepEqual((await tableTallies(1, 100)).map(({ playerId, victories, draws, defeats }) => [playerId, victories, draws, defeats]), [
		[alice, 2, 1, 0], [carol, 0, 1, 0], [bob, 0, 0, 2],
	]);
});
test("le classement recommence avec d'autres jeux", async () => {
	const id = await open('Alice');
	includes(await site.submit('Alice', `group/${id}/changeGame`), 'au moins un jeu');
	await site.submit('Alice', `group/${id}/changeGame`, { game_6: 1 });
	assert.deepEqual((await findTable(id)).games, [6]);
});

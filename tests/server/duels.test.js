import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DAY, SECOND, clock, fromLocal } from '../../server/core/clock.mjs';
import * as db from '../../server/core/db.mjs';
import { contradictions } from '../../server/game/audit.mjs';
import { findDuel, findUnfinished } from '../../server/game/duels.mjs';
import { scoresOf } from '../../server/game/scores.mjs';
import { saveSetting } from '../../server/game/settings.mjs';
import { itemsOfType, offerItem } from '../../server/game/shop.mjs';
import { excludes, includes } from '../support/markup.js';
import { idOf, openSite } from '../support/site.js';

const START = '{"data":["Init",0],"seeds":null}';
const INIT = '[0,[["init",["Init",0],null]]]', INIT_WITH_DATA = '[0,[["init",["Init",0,[]],null]]]';
const END_TURN_1 = '[900,[["set","turn",2],["data",["Set",1,50,50,1,0],true]]]';
const END_TURN_2 = '[900,[["set","turn",1],["data",["Set",1,51,50,1,0],true]]]';
const DISPUTED = { reason: 'disputed', winner: null };

const site = openSite({ CAFEJEUX_ADMINISTRATORS: idOf('Admin') });

const search = async (name, game) => (await site.json(name, 'POST', `duel/search/${game}`)).duel;
const news = (name, id, from = 0) => site.json(name, 'GET', `duel/${id}?from=${from}`);
const stateOf = async (name, id) => (await news(name, id)).state;
const endOf = async (name, id) => (await stateOf(name, id)).end;
const send = async (name, id, position, body) => (await site.call(name, 'POST', `duel/${id}/messages/${position}`, { body })).status;
const tell = (name, id, what) => site.call(name, 'POST', `duel/${id}/${what}`);

/** Rend les noms des deux joueurs, dans l'ordre, et l'id du duel. */
async function startDuel({ isReady = true, game = 5 } = {}) {
	await search('Alice', game);
	const { id, names: [first, second] } = await search('Bob', game);
	await search('Alice', game);
	if (isReady) assert.equal(await send(first, id, 0, game === 5 ? INIT : INIT_WITH_DATA), 200);
	return [first, second, id];
}
/** Avec un juge qui permet tout. */
function startJudgedDuel() {
	site.judge.start = START;
	site.judge.ruling = { verdict: 'allowed', result: null };
	return startDuel();
}
/** Les deux joueurs restent là. */
async function waitFor(name, id, seconds) {
	for (; seconds > 0; seconds -= 20) {
		await site.wait(Math.min(seconds, 20));
		await news('Alice', id);
		await news('Bob', id);
	}
	return stateOf(name, id);
}

test('les joueurs du même jeu se rencontrent', async () => {
	assert.equal(await search('Alice', 5), null);
	assert.equal(await search('Alice', 5), null);
	const bob = await search('Bob', 5), alice = await search('Alice', 5);
	assert.equal(alice.id, bob.id);
	assert.deepEqual([alice.seat, bob.seat].sort(), [1, 2]);
	assert.deepEqual(alice.names, bob.names);
	assert.equal(alice.names[alice.seat - 1], 'Alice');
	assert.equal(await search('Carol', 5), null, 'le duel est complet');
});
test('ceux de jeux différents non', async () => {
	assert.equal(await search('Alice', 5), null);
	assert.equal(await search('Bob', 6), null);
	assert.equal(await search('Alice', 5), null);
});
test('qui ne cherche plus est oublié', async () => {
	await search('Alice', 5);
	await site.act('Alice', 'duel/search/cancel');
	assert.equal(await search('Bob', 5), null);
	await site.wait(20);
	assert.equal(await search('Alice', 5), null, 'Bob a fermé la page');
	assert.ok(await search('Carol', 5), 'Alice a pris la place de Bob');
});
test("les autres voient qu'un joueur attend, jusqu'à son départ", async () => {
	const waiting = async name => (await site.news(name)).waiting;
	const badge = async name => /<span class="waitingPlayer" data-game="5"([^>]*)>/.exec(await site.visit(name, 'game'))[1];
	await search('Alice', 5);
	assert.deepEqual(await waiting('Bob'), { 5: 1 });
	assert.equal(await badge('Bob'), '');
	assert.deepEqual(await waiting('Alice'), {}, 'pas pour elle-même');
	assert.match(await badge('Alice'), /hidden/);
	await site.act('Alice', 'duel/search/cancel');
	assert.deepEqual(await waiting('Bob'), {});
	await search('Alice', 5);
	await site.wait(16);
	assert.deepEqual(await waiting('Bob'), {}, 'page fermée');
});
const playRobot = async name => {
	await search(name, 5);
	await site.json(name, 'POST', 'robot/start?level=1;game=5');
};
const invitationOf = async name => (await site.news(name, '?standby=1')).invitation;
const accept = async name => (await site.json(name, 'POST', 'duel/invitation/accept')).started;
const sugarOf = async name => (await site.purse(name)).freeSugar;

test('contre un robot, un joueur attend toujours', async () => {
	await playRobot('Alice');
	for (let i = 0; i < 4; i++) {
		await site.wait(10);
		assert.equal(await invitationOf('Alice'), null);
	}
	assert.deepEqual((await site.news('Bob')).waiting, { 5: 1 });
	await search('Carol', 5);
	assert.deepEqual((await site.news('Bob')).waiting, { 5: 2 });
	await site.act('Alice', 'duel/search/cancel');
	assert.deepEqual((await site.news('Bob')).waiting, { 5: 1 }, 'sa partie est finie');
});
test('le premier qui clique joue avec celui qui cherche', async () => {
	await playRobot('Alice');
	await playRobot('Carol');
	const { duel, hasStandby } = await site.json('Bob', 'POST', 'duel/search/5');
	assert.deepEqual([duel, hasStandby], [null, true]);
	const sugar = await sugarOf('Alice');
	for (const name of ['Alice', 'Carol']) assert.equal(typeof await invitationOf(name), 'number', 'sans dire qui');
	assert.equal(await sugarOf('Alice'), sugar, 'rien à payer sans cliquer');

	assert.deepEqual((await Promise.all(['Alice', 'Carol'].map(accept))).toSorted(), [false, true]);
	const [winner, loser] = (await site.news('Alice')).duel ? ['Alice', 'Carol'] : ['Carol', 'Alice'];
	assert.equal(await sugarOf(loser), sugar, 'trop tard : rien à payer');
	assert.equal(await sugarOf(winner), sugar - 1);
	assert.equal(await invitationOf(loser), null);
	assert.equal((await search('Bob', 5)).id, (await search(winner, 5)).id);
	assert.deepEqual((await site.news('Dave')).waiting, { 5: 1 }, 'le second attend toujours');
});
test("qui finit sa partie n'est plus dérangé par la même personne", async () => {
	await playRobot('Alice');
	await search('Bob', 5);
	await site.act('Alice', 'duel/invitation/decline');
	assert.equal(await invitationOf('Alice'), null);
	assert.equal((await site.json('Bob', 'POST', 'duel/search/5')).hasStandby, false);
	assert.deepEqual((await site.news('Bob')).waiting, {});
	assert.deepEqual((await site.news('Carol')).waiting, { 5: 2 });
	await site.act('Bob', 'duel/search/cancel');
	await search('Carol', 5);
	assert.ok(await invitationOf('Alice'), "Carol est quelqu'un d'autre");
	await site.act('Carol', 'duel/search/cancel');
	assert.equal(await invitationOf('Alice'), null);
	assert.equal(await accept('Alice'), false, 'plus personne');
});
test('deux joueurs qui cherchent au même moment ont une seule partie', async () => {
	await site.player('Alice');
	await site.player('Bob');
	await Promise.all(['Alice', 'Bob', 'Alice', 'Bob'].map(name => site.call(name, 'POST', 'duel/search/5')));
	assert.equal(await db.count('SELECT COUNT(*) FROM duel'), 1);
	assert.equal((await findUnfinished(idOf('Alice'))).id, (await findUnfinished(idOf('Bob'))).id);
});
test('un joueur a une partie à la fois', async () => {
	const [first] = await startDuel();
	assert.equal(await site.statusOf(first, 'POST', 'duel/search/5'), 409);
	assert.equal(await site.statusOf(first, 'POST', 'duel/search/6'), 409);
});
test('seuls les jeux sortis ont des parties', async () => {
	for (const game of [12, 99]) assert.equal(await site.statusOf('Alice', 'POST', `duel/search/${game}`), 404);
});
test("une option sert quand les deux joueurs l'ont", async () => {
	for (const [name, options] of [['Alice', [0, 1, 2]], ['Bob', [1, 2]]]) {
		const { id } = await site.player(name);
		for (const option of options) await offerItem(id, itemsOfType('GameOption').find(({ target }) => target === `4_${option}`));
	}
	await site.submit('Alice', 'user/options', { opt_4_0: 1, opt_4_1: 1 });
	await search('Alice', 4);
	assert.deepEqual((await search('Bob', 4)).options, [false, true, false]);
	includes(await site.visit('Alice', 'game/4'), 'data-options="[true,true,false]"', 'un robot les accepte toutes');
});

test("les messages arrivent à l'adversaire tels quels et dans l'ordre", async () => {
	const [first, second, id] = await startDuel({ game: 7 });
	const payload = '[12,[["data",["Shoot",1,0.1234567890123456,5000,[1.0,[],{}]],null]]]';
	assert.equal(await send(first, id, 1, payload), 200);
	assert.equal(await send(first, id, 1, '[0,[]]'), 200, 'renvoyé après une erreur de réseau : ignoré');
	const { text } = await site.call(second, 'GET', `duel/${id}?from=0`);
	assert.ok(text.startsWith(`{"messages":[${INIT_WITH_DATA},${payload}],`), text);
	assert.equal((await news(second, id, 1)).messages.length, 1);
	assert.deepEqual((await news(second, id, 2)).messages, []);
	assert.deepEqual((await news(first, id)).messages, [], 'un joueur ne reçoit pas ses propres messages');
});
test('les faux messages sont refusés, et ne changent rien', async () => {
	const [first, second, id] = await startDuel();
	const refused = [
		[1, 'nothing'], [1, '{"a":1}'], [1, '[0,["text"]]'], [1, '[0,[{"a":1}]]'], [3, '[0,[]]'],
		[1, `[0,[["data","${'a'.repeat(100_000)}"]]]`],
		[1, '[0,[["set","turn",2]]]'],
		[1, `[0,[]${' '.repeat(15_000)}]`],
	];
	for (const [position, body] of refused) assert.equal(await send(first, id, position, body), 400, body.slice(0, 40));
	assert.equal(await send(second, id, 0, END_TURN_2), 400, "ce n'est pas son tour");
	const { messages, state } = await news(second, id);
	assert.equal(state.turn, 1);
	assert.equal(messages.length, 1);
});
test('un joueur ne peut pas remplir la base', async () => {
	const [first, , id] = await startDuel();
	const message = `[0,[["data",["Set",1,50,50,1,0],null]]${' '.repeat(14_900)}]`;
	const statuses = [];
	for (let i = 1; i < 20; i++) statuses.push(await send(first, id, i, message));
	assert.deepEqual(statuses, [...Array(13).fill(200), ...Array(6).fill(400)]);
});
test('seuls ses joueurs voient un duel', async () => {
	const [, , id] = await startDuel();
	assert.equal(await site.statusOf('Carol', 'GET', `duel/${id}`), 404);
	assert.equal(await site.statusOf('Carol', 'POST', `duel/${id}/leave`), 404);
	assert.equal(await site.guest().get(`duel/${id}`), '<reboot/>');
});

test('les chronos suivent les tours', async () => {
	const [first, second, id] = await startDuel({ isReady: false });
	await site.wait(10);
	assert.deepEqual((await stateOf(first, id)).time, [300_000, 300_000], 'le premier joueur charge le jeu');
	await send(first, id, 0, INIT);
	await site.wait(20);
	await send(second, id, 0, END_TURN_2);
	assert.equal((await stateOf(second, id)).turn, 1, 'seul le joueur actif finit le tour');
	await send(first, id, 1, END_TURN_1);
	await send(first, id, 1, END_TURN_1);
	await site.wait(5);
	const { turn, time } = await stateOf(second, id);
	assert.equal(turn, 2);
	assert.deepEqual(time, [280_000, 295_000]);
});
test("tout le monde peut regarder une partie, un peu plus tard", async () => {
	const [first, second, id] = await startDuel();
	await site.wait(2);
	await send(first, id, 1, END_TURN_1);
	await site.wait(2);
	const watch = (from = 0) => site.visit('Carol', `party/${id}/messages?from=${from}`);
	includes(await site.visit('Carol', 'game/observe'), id);
	const page = await site.visit('Carol', `party/${id}/watch`);
	includes(page, '<duel-recording');
	includes(page, 'data-action="fullScreen"');
	assert.equal(JSON.parse(await watch()).messages.length, 1);
	await send(second, id, 0, END_TURN_2);
	await site.wait(4);
	const { messages: [[seat, sentAt], [, next]] } = JSON.parse(await watch());
	assert.deepEqual([seat, next - sentAt], [1, 2_000]);
	includes(await watch(), `${END_TURN_1}],[2,`);
	includes(await watch(2), `${END_TURN_2}]],"state":{"winner":null,"end":null}`);
	await tell(second, id, 'claim/won');
	includes(await watch(3), '"state":{"winner":2,"end":null}');
	await tell(first, id, 'claim/not-won');
	assert.equal(await watch(3), '{"messages":[],"state":{"winner":2,"end":"finished"}}');
	includes(await site.visit(first, 'party/history'), id);
	await site.wait(31 * DAY / SECOND);
	await site.act(first, 'user/drink?id=0');
	const history = await site.visit(first, 'party/history');
	includes(history, '<fill');
	excludes(history, id);
});
test('seules les parties qui existent se regardent', async () => {
	const id = '0'.repeat(32);
	assert.equal(await site.statusOf('Alice', 'GET', `party/${id}/watch`), 404);
	assert.equal(await site.statusOf('Alice', 'GET', `party/${id}/messages`), 404);
});

test('sans temps, un joueur perd', async () => {
	const [first, second, id] = await startDuel();
	await send(first, id, 1, END_TURN_1);
	for (let i = 0; i < 10; i++) {
		assert.equal(await endOf(first, id), null);
		assert.equal(await endOf(second, id), null);
		await site.wait(30);
	}
	await site.wait(3);
	assert.deepEqual(await endOf(second, id), { reason: 'timeout', winner: 1 });
});
for (const [claim1, claim2, winner] of [['won', 'not-won', 1], ['not-won', 'won', 2], ['not-won', 'not-won', null], ['won', 'won', null]]) {
	test(`le résultat demande l'accord des deux joueurs : ${claim1}, ${claim2}`, async () => {
		const [first, second, id] = await startDuel();
		await tell(first, id, `claim/${claim1}`);
		await tell(first, id, 'claim/won');
		assert.equal(await endOf(second, id), null);
		assert.equal(await search(first, 6), null, 'un joueur qui a fini peut rejouer');
		await tell(second, id, `claim/${claim2}`);
		const end = { reason: 'finished', winner };
		assert.deepEqual(await endOf(first, id), end);
		await tell(second, id, 'leave');
		assert.deepEqual(await endOf(first, id), end, 'trop tard pour changer');
	});
}
/** Sinon, un joueur arrêterait les chronos en disant aussitôt qu'il a gagné. */
test('une fausse victoire ne rapporte rien', async () => {
	const [first, second, id] = await startDuel();
	const before = await site.purse(second);
	await tell(first, id, 'claim/won');
	assert.equal((await waitFor(second, id, 60)).time[0], 240_000, 'les chronos tournent encore');
	assert.equal((await waitFor(second, id, 300)).end, null, "la partie de l'adversaire peut être un peu en retard");
	assert.deepEqual((await waitFor(second, id, 5)).end, DISPUTED);
	assert.equal((await site.purse(second)).freeSugar, before.freeSugar + 1);
	assert.deepEqual(await scoresOf(idOf(first)), {});
	includes(await site.visit('Admin', 'admin/duels'), 'Contestée');
	assert.equal((await contradictions(0)).length, 2);
});
test('un perdant ne peut pas refuser de voir la fin', async () => {
	const [first, second, id] = await startDuel();
	await send(first, id, 1, END_TURN_1);
	await tell(first, id, 'claim/won');
	assert.equal((await waitFor(second, id, 355)).end, null);
	assert.deepEqual((await waitFor(second, id, 10)).end, { reason: 'timeout', winner: 1 });
});
test("une partie bloquée n'a pas de gagnant", async () => {
	const [first, second, id] = await startDuel();
	await tell(second, id, 'claim/broken');
	await tell(first, id, 'claim/won');
	assert.deepEqual(await endOf(first, id), DISPUTED);
});
test("partir donne la victoire à l'adversaire", async () => {
	const [first, second, id] = await startDuel();
	await tell(first, id, 'leave');
	assert.deepEqual(await endOf(second, id), { reason: 'left', winner: 2 });
	assert.equal(await search(first, 5), null);
});
/** Points au classement et expérience du gagnant puis du perdant. */
const scoresIn = async (...names) => Promise.all(names.map(async name => {
	const score = (await scoresOf(idOf(name)))[5];
	return [score?.rating ?? null, score?.experience.points ?? 0];
}));
test('une victoire trop rapide donne des points, mais ni caps ni expérience', async () => {
	const [first, second, id] = await startDuel();
	await site.wait(29);
	await tell(first, id, 'leave');
	const { end, isShort } = await stateOf(second, id);
	assert.deepEqual([end, isShort], [{ reason: 'left', winner: 2 }, true]);
	assert.equal((await site.purse(second)).caps, 0);
	assert.deepEqual(await scoresIn(second, first), [[1016, 0], [984, 0]]);
	excludes(await site.visit(second, 'pvmsg/list'), 'Bravo pour cette victoire');
	includes(await site.visit(second, 'help/prizeTokens'), 'moins de 30 secondes');
});
test('une partie assez longue rapporte tout', async () => {
	const [first, second, id] = await startDuel();
	await send(first, id, 1, END_TURN_1);
	await site.wait(30);
	await tell(first, id, 'leave');
	assert.equal((await stateOf(second, id)).isShort, false);
	assert.equal((await site.purse(second)).caps, 6);
	assert.deepEqual(await scoresIn(second, first), [[1016, 20], [984, 10]]);
});
test("l'attente d'un joueur parti n'allonge pas la partie", async () => {
	const [, second, id] = await startDuel();
	await site.wait(10);
	await news('Alice', id);
	await news('Bob', id);
	await site.wait(40);
	await news(second, id);
	await site.wait(10);
	const { end, isShort } = await stateOf(second, id);
	assert.deepEqual([end, isShort], [{ reason: 'left', winner: 2 }, true]);
});
test('les administrateurs changent la durée minimale', async () => {
	await saveSetting('shortest_game', 0);
	const [first, second, id] = await startDuel();
	await tell(first, id, 'leave');
	assert.equal((await stateOf(second, id)).isShort, false);
	assert.equal((await site.purse(second)).caps, 6);
	excludes(await site.visit(second, 'help/prizeTokens'), 'Une partie de moins');
});
test('un gagnant peut partir aussitôt', async () => {
	const [first, second, id] = await startDuel();
	await tell(first, id, 'claim/won');
	await tell(first, id, 'leave');
	assert.equal(await endOf(second, id), null, "l'adversaire n'a pas encore vu la fin");
	await tell(second, id, 'leave');
	assert.equal((await endOf(first, id)).winner, 1);
});
test('un joueur silencieux perd', async () => {
	const [first, second, id] = await startDuel();
	await site.wait(40);
	assert.equal(await endOf(second, id), null);
	await site.wait(10);
	for (const name of [second, first]) assert.deepEqual(await endOf(name, id), { reason: 'left', winner: 2 });
});
test('un duel qui ne commence jamais est annulé', async () => {
	const [first, second, id] = await startDuel({ isReady: false });
	for (const seconds of [30, 31]) {
		assert.equal(await endOf(first, id), null);
		assert.equal(await endOf(second, id), null);
		await site.wait(seconds);
	}
	assert.deepEqual(await endOf(first, id), { reason: 'cancelled', winner: null });
});
test('une partie continue après minuit', async () => {
	site.moveClock(fromLocal(2026, 1, 10, 23, 59, 50));
	const [first, , id] = await startDuel();
	await site.wait(20);
	assert.equal(await send(first, id, 1, END_TURN_1), 200);
});
test('les messages des anciennes parties sont oubliés, pas leur résultat', async () => {
	const [first, , id] = await startDuel();
	await tell(first, id, 'leave');
	const count = () => db.count('SELECT COUNT(*) FROM duel_message WHERE duel_id = :id', { id });
	const playAgain = async () => {
		for (const name of ['Carol', 'Dave']) {
			await site.act(name, 'user/drink?id=0');
			await search(name, 5);
		}
		await tell('Carol', (await findUnfinished(idOf('Dave'))).id, 'leave');
	};
	await site.wait(29 * DAY / SECOND);
	await playAgain();
	assert.equal(await count(), 1);
	await site.wait(2 * DAY / SECOND);
	await playAgain();
	assert.equal(await count(), 0);
	assert.equal(await db.count('SELECT COUNT(*) FROM duel WHERE NOT is_recorded'), 1);
	assert.ok((await findDuel(id)).createdAt < clock.now());
});

test('le serveur tire le début', async () => {
	site.judge.start = '{"data":["Init",0,[3]],"seeds":[4,1.5]}';
	await search('Alice', 7);
	const duels = [await search('Bob', 7), await search('Alice', 7)].sort((a, b) => a.seat - b.seat);
	const { id, names: [first] } = duels[0];
	assert.equal(duels[0].start, site.judge.start);
	assert.equal(duels[1].start, null, 'il le reçoit du premier');
	const start = init => send(first, id, 0, `[0,[["init",${init}]]]`);
	for (const init of ['["Init",0,[2]],[4,1.5]', '["Init",0,[3]],[4,2]', '["Init",0,[3]],null']) assert.equal(await start(init), 400, init);
	assert.deepEqual(site.judge.messages, []);
	assert.equal(await start('["Init",0,[3]],[4,1.5]'), 200);
	assert.equal(site.judge.messages.length, 1);
});
test('le juge voit tous les messages', async () => {
	const [first, second, id] = await startJudgedDuel();
	await send(first, id, 1, END_TURN_1);
	await send(second, id, 0, END_TURN_2);
	assert.deepEqual(site.judge.messages, [[1, INIT], [1, END_TURN_1], [2, END_TURN_2]]);
});
test('un coup interdit est refusé', async () => {
	const [first, second, id] = await startJudgedDuel();
	site.judge.ruling = { verdict: 'refused', result: null };
	assert.equal(await send(first, id, 1, END_TURN_1), 400);
	const { messages, state } = await news(second, id);
	assert.equal(messages.length, 1);
	assert.equal(state.turn, 1);
	site.judge.ruling = { verdict: 'allowed', result: null };
	assert.equal(await send(first, id, 1, END_TURN_1), 200, 'la partie continue');
});
for (const [result, winner] of [[1, 1], [2, 2], [0, null]]) {
	test(`le juge connaît le gagnant : ${result}`, async () => {
		const [first, second, id] = await startJudgedDuel();
		site.judge.ruling = { verdict: 'allowed', result };
		await send(first, id, 1, END_TURN_1);
		assert.equal(await endOf(second, id), null, 'il doit voir le dernier coup');
		await tell(first, id, 'claim/won');
		await tell(second, id, 'claim/won');
		assert.deepEqual(await endOf(first, id), { reason: 'finished', winner });
		const liars = [first, second].filter((_, i) => i + 1 !== winner).map(idOf);
		assert.deepEqual((await contradictions(0)).map(({ playerId }) => playerId).sort(), liars.sort());
	});
}
for (const what of ['leave', 'claim/broken', null]) {
	test(`un perdant n'évite pas la défaite : ${what ?? 'silence'}`, async () => {
		const [first, second, id] = await startJudgedDuel();
		site.judge.ruling = { verdict: 'allowed', result: 1 };
		await send(first, id, 1, END_TURN_1);
		if (what) await tell(second, id, what);
		assert.deepEqual((await waitFor(first, id, what ? 1 : 370)).end, { reason: 'finished', winner: 1 });
	});
}
test("avec le juge, une fausse victoire n'est pas crue", async () => {
	const [first, second, id] = await startJudgedDuel();
	await tell(first, id, 'claim/won');
	includes(await site.visit('Carol', 'game/observe'), id);
	assert.equal((await waitFor(second, id, 300)).end, null);
	assert.deepEqual((await waitFor(second, id, 5)).end, { reason: 'timeout', winner: 2 });
	assert.deepEqual((await contradictions(0)).map(({ playerId }) => playerId), [idOf(first)]);
});
test("une partie bloquée est perdue quand le juge l'a suivie", async () => {
	const [first, second, id] = await startJudgedDuel();
	await tell(second, id, 'claim/broken');
	assert.deepEqual(await endOf(first, id), { reason: 'left', winner: 1 });
});
test('la partie continue sans le juge, qui peut revenir', async () => {
	const [first, second, id] = await startJudgedDuel();
	site.judge.ruling = { verdict: 'unknown', result: null };
	assert.equal(await send(first, id, 1, END_TURN_1), 200);
	site.judge.ruling = { verdict: 'allowed', result: null };
	await send(second, id, 0, END_TURN_2);
	await tell(second, id, 'claim/broken');
	assert.deepEqual(await endOf(first, id), { reason: 'left', winner: 1 });
});
test('sans le juge, une partie bloquée est annulée', async () => {
	const [first, second, id] = await startJudgedDuel();
	site.judge.ruling = { verdict: 'unknown', result: null };
	await send(first, id, 1, END_TURN_1);
	await tell(second, id, 'claim/broken');
	assert.deepEqual(await endOf(first, id), DISPUTED);
});

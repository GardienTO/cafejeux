import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Bridge } from '../../public/js/play/bridge.js';
import { CRUMBLE, EXPANZ, MAGMAX, MINIWAR, QUAT } from '../../public/js/play/games.js';
import { FakeClient } from '../support/fake-client.js';

function load() {
	const calls = [];
	const record =
		name =>
		(...values) =>
			page.events.push([name, ...values]);
	const page = {
		names: ['Alice', '<b>$me'],
		events: [],
		client: player => ({
			receive: (isMine, data) => calls.push([player, isMine, data]),
			passTurn: turn => calls.push([player, 'turn', turn]),
			stop: (...reason) => calls.push([player, 'stop', ...reason]),
		}),
		...Object.fromEntries(
			['start', 'showTurn', 'showColors', 'showInfos', 'addMessage', 'win', 'over'].map(name => [name, record(name)]),
		),
	};
	const last = name => page.events.findLast(([event]) => event === name)?.[1];
	return { bridge: new Bridge(page), calls, page, last };
}

function loadSeat(seat) {
	const { page, calls } = load();
	const relayed = [];
	return { bridge: new Bridge(page, { seat, relay: item => relayed.push(item) }), calls, relayed };
}

test('le second client part des données du premier', () => {
	const { bridge, page } = load();
	assert.deepEqual(bridge.start(QUAT, 1, ['Init', 0, 'first']), ['Init', 0, 'first']);
	assert.deepEqual(bridge.start(QUAT, 2, ['Init', 0, 'second']), ['Init', 0, 'first']);
	assert.deepEqual(page.events, [['start']]);
});

test('personne ne joue avant que les deux clients soient là', () => {
	const { bridge } = load();
	assert.equal(bridge.isReady(1), false);
	assert.equal(bridge.isReady(2), false);
	assert.equal(bridge.isReady(1), true);
	bridge.start(QUAT, 1, []);
	assert.equal(bridge.isReady(2), true);
});

test('en ligne, seul le second joueur attend', () => {
	assert.equal(loadSeat(1).bridge.isReady(1), true);
	const { bridge } = loadSeat(2);
	assert.equal(bridge.isReady(2), false);
	bridge.receive(['init', ['Init', 0], null]);
	assert.equal(bridge.isReady(2), true);
});

test('Magmax donne une graine à chaque joueur, tirée une fois', () => {
	const { bridge } = load();
	bridge.start(MAGMAX, 1, ['Init', 0, 1, 1234]);
	const { seeds } = bridge;
	bridge.start(MAGMAX, 2, ['Init', 0, 1, 9]);
	assert.equal(seeds[0], 1234);
	assert.notEqual(seeds[0], seeds[1]);
	assert.equal(bridge.seeds, seeds);
});

test('les deux clients reçoivent chaque message, puis le tour', () => {
	const { bridge, calls, last } = load();
	bridge.send(1, 'a', false);
	bridge.send(1, 'b', true);
	bridge.send(2, null, true);
	assert.deepEqual(calls, [
		[1, true, 'a'],
		[2, false, 'a'],
		[1, true, 'b'],
		[1, 'turn', 2],
		[2, false, 'b'],
		[2, 'turn', 2],
		[1, 'turn', 1],
		[2, 'turn', 1],
	]);
	assert.equal(last('showTurn'), 1);
});

test("ce qu'un pont transmet donne les mêmes messages à l'autre joueur", () => {
	const [alice, bob] = [loadSeat(1), loadSeat(2)];
	alice.bridge.start(QUAT, 1, ['Init', 0]);
	alice.bridge.send(1, 'a', false);
	alice.bridge.send(1, 'b', true);
	assert.deepEqual(alice.relayed, [
		['init', ['Init', 0], null],
		['data', 'a', null],
		['set', 'turn', 2],
		['data', 'b', true],
	]);
	alice.relayed.forEach(item => bob.bridge.receive(item));
	assert.deepEqual(alice.calls, [
		[1, true, 'a'],
		[1, true, 'b'],
		[1, 'turn', 2],
	]);
	assert.deepEqual(bob.calls, [
		[2, false, 'a'],
		[2, false, 'b'],
		[2, 'turn', 2],
	]);
	assert.deepEqual(bob.relayed, []);
});

test('des messages envoyés en même temps ont le même ordre pour les deux joueurs', () => {
	const [alice, bob] = [loadSeat(1), loadSeat(2)];
	const pass = (from, to) => from.relayed.splice(0).forEach(item => to.bridge.receive(item));
	const seen = ({ calls }) => calls.splice(0).map(([, isMine, data]) => (isMine === 'turn' ? 'turn' : data));
	alice.bridge.start(QUAT, 1, []);
	alice.bridge.send(1, 'a', true);
	pass(alice, bob);
	assert.deepEqual(
		[seen(alice), seen(bob)],
		[
			['a', 'turn'],
			['a', 'turn'],
		],
	);

	alice.bridge.send(1, 'late', false);
	bob.bridge.send(2, 'b', false);
	pass(alice, bob);
	pass(bob, alice);
	assert.deepEqual(
		[seen(alice), seen(bob)],
		[
			['b', 'late'],
			['b', 'late'],
		],
	);

	// Le tour passe avant que le message arrive.
	alice.bridge.send(1, 'later', false);
	bob.bridge.send(2, 'c', true);
	pass(bob, alice);
	alice.bridge.send(1, 'd', false);
	pass(alice, bob);
	assert.deepEqual(
		[seen(alice), seen(bob)],
		[
			['c', 'turn', 'later', 'd'],
			['c', 'turn', 'later', 'd'],
		],
	);
	assert.deepEqual(bob.relayed, [], "rien à dire : l'adversaire connaît l'ordre");
});

test('la page peut arrêter la partie', () => {
	const { bridge, calls } = loadSeat(2);
	bridge.stop(1, true);
	assert.deepEqual(calls, [[2, 'stop', 1, true]]);
});

test('la page connaît le gagnant et la fin', () => {
	const { bridge, page } = load();
	bridge.win(2);
	bridge.end();
	assert.deepEqual(page.events, [['win', 2], ['showTurn', 0], ['over']]);
});

test("les couleurs sont données dans l'ordre des joueurs", () => {
	const { bridge, last } = load();
	bridge.showColors(1, 0xaa0000, 0x0000bb);
	assert.deepEqual(last('showColors'), [0xaa0000, 0x0000bb]);
	bridge.showColors(2, 0x0000bb, 0xaa0000);
	assert.deepEqual(last('showColors'), [0xaa0000, 0x0000bb]);
});

test("Miniwar a des couleurs, même s'il ne les donne pas", () => {
	const { bridge, last } = load();
	bridge.start(MINIWAR, 1, ['Init', 0]);
	bridge.start(MINIWAR, 2, ['Init', 0]);
	assert.deepEqual(last('showColors'), [0xff0000, 0x5f8efe]);
});

test("sur un écran partagé, les scores gardent l'ordre des joueurs", () => {
	const { bridge, last } = load();
	bridge.start(EXPANZ, 1, ['Init', 0]);
	bridge.send(1, null, true);
	bridge.showInfos(1, 'not the active player');
	bridge.showInfos(2, '<div class="score0">20</div><div class="score1">10</div><p></p>');
	assert.equal(last('showInfos'), '<div class="score0">10</div><div class="score1">20</div><p></p>');
});

test('les noms des joueurs sont rendus sûrs', () => {
	const { bridge, last } = load();
	bridge.start(CRUMBLE, 1, ['Init', 0]);
	bridge.addMessage(1, '$me gagne contre $other');
	assert.equal(last('addMessage'), 'Alice gagne contre &#60;b&#62;$me');
});

test('une partie entière sur un écran partagé', () => {
	const { page } = load();
	const bridge = new Bridge(page);
	const clients = [1, 2].map(player => new FakeClient({ bridge, player }));
	page.client = player => clients[player - 1];
	for (let image = 0; image < 2000; image++) {
		clients.forEach(client => client.image());
		clients.find(client => client.canPlay)?.playLast(image);
	}
	assert.equal(clients[0].moves.length, 5);
	assert.deepEqual(clients[0].moves, clients[1].moves);
	assert.deepEqual(
		clients.map(client => client.collisions),
		[0, 0],
	);
	assert.deepEqual(
		clients.map(client => client.screen),
		['won', 'lost'],
	);
});

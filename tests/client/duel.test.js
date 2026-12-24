import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Outbox } from '../../public/js/duel/outbox.js';
import { Replay } from '../../public/js/duel/replay.js';
import { settle, startDuel } from '../support/duel.js';
import { FakeClient } from '../support/fake-client.js';
import { startOnlineMatch } from '../support/match.js';

const start = options => startDuel(settings => new FakeClient({ ...settings, ...options }));

const play = ({ client }, image) => client.canPlay && client.playLast(image);

test('les deux ordinateurs voient la même partie', async () => {
	const {
		computers: [alice, bob],
		run,
	} = await start();
	await run(1500, { play });

	assert.equal(alice.client.moves.length, 5);
	assert.deepEqual(alice.client.moves, bob.client.moves);
	assert.deepEqual([alice.client.collisions, bob.client.collisions], [0, 0]);
	assert.deepEqual(alice.client.init, bob.client.init);
	assert.deepEqual([alice.client.screen, bob.client.screen], ['won', 'lost']);
	assert.deepEqual(alice.last('showResult'), [{ reason: 'finished', won: true }]);
	assert.deepEqual(bob.last('showResult'), [{ reason: 'finished', won: false }]);
	assert.equal(alice.game.isRunning, false);
});

test('tous voient le même ordre quand les deux joueurs envoient en même temps', async () => {
	const {
		server,
		computers: [alice, bob],
		run,
		watch,
	} = await start();
	await run(100);
	alice.client.playLast(1);
	await run(200, { play: ({ client }) => client === bob.client && client.canPlay && client.play(2) });
	alice.client.play(3);
	bob.client.play(4);
	await run(400);
	assert.deepEqual(alice.client.moves.slice(-2), [
		[2, 4],
		[1, 3],
	]);
	assert.deepEqual(alice.client.moves, bob.client.moves);
	assert.ok(server.log.some(([, , [, items]]) => items.some(([type]) => type === 'echo')));
	const television = await watch();
	await television.run(1500);
	assert.deepEqual(television.client.moves, bob.client.moves);
});

test("un faux coup ne peut pas bloquer la page de l'adversaire", async () => {
	// Le jeu cherche une place sous le « cosmo », qui est hors du sol.
	const match = await startOnlineMatch('miniwar', { seed: 3, maxRun: 1500 });
	const [alice, bob] = match.computers;
	await match.wait(60);
	const move = ['Place', 1, 0, 100_000, 100_000];
	await match.server.for(1).send(
		'd',
		1,
		JSON.stringify([
			0,
			[
				['set', 'turn', 2],
				['data', move, true],
			],
		]),
	);
	await match.wait(200);

	assert.deepEqual(
		bob.client.errors.map(({ message }) => message),
		['Ce programme ne finit jamais'],
	);
	assert.deepEqual(match.server.end, { reason: 'disputed', winner: null });
	assert.deepEqual(bob.last('showResult'), [{ reason: 'disputed', won: null }]);
	assert.deepEqual(alice.last('showResult'), [{ reason: 'disputed', won: null }]);
});

test("un ordinateur parti en retard rattrape l'autre", async () => {
	const {
		computers: [alice, bob],
		run,
	} = await start();
	await run(1500, { play, first: [0, 500] });
	assert.equal(alice.client.moves.length, 5);
	assert.deepEqual(alice.client.moves, bob.client.moves);
	assert.equal(bob.client.collisions, 0);
});

test("des coups arrivés ensemble ne sont pas appliqués d'un coup", async () => {
	const {
		computers: [alice, bob],
		run,
	} = await start();
	await run(100);
	[1, 2, 3].forEach(number => alice.client.play(number));
	await run(300);
	assert.deepEqual(bob.client.moves, [
		[1, 1],
		[1, 2],
		[1, 3],
	]);
	assert.deepEqual([alice.client.collisions, bob.client.collisions], [0, 0]);
});

test('un onglet caché attend, prévient le joueur, puis montre les coups', async () => {
	const {
		computers: [alice, bob],
		run,
	} = await start();
	await run(100);
	alice.client.playLast(1);
	await run(2);
	// Alice regarde ailleurs avant la fin de sa propre animation.
	alice.hidden = true;
	await run(300, { play });
	assert.equal(bob.client.moves.length, 2);
	assert.equal(alice.client.moves.length, 1);
	assert.deepEqual(alice.last('alertTurn'), []);

	alice.hidden = false;
	await run(1200, { play });
	assert.equal(alice.client.moves.length, 5);
	assert.deepEqual(alice.client.moves, bob.client.moves);
	assert.equal(alice.client.collisions, 0);
});

const alertsOf = computer => computer.events.filter(([name, sound]) => name === 'alertTurn' || sound === '_MyTurn');

test('pas de son pour un tour déjà connu du joueur', async () => {
	const {
		computers: [alice, bob],
		run,
	} = await start();
	await run(100);
	alice.hidden = true;
	await run(200);
	assert.deepEqual(alertsOf(alice), [], "Alice a vu qu'elle commence");

	alice.hidden = false;
	alice.client.playLast(1);
	await run(100);
	bob.client.playLast(2);
	await run(200);
	assert.deepEqual(alertsOf(alice), [['playSound', '_MyTurn']]);
	alice.hidden = true;
	await run(200);
	assert.equal(alertsOf(alice).length, 1, "elle l'a entendu avant de partir");
});

test('pas de son pour un joueur qui vient de jouer', async () => {
	const {
		computers: [alice],
		run,
	} = await start();
	await run(100);
	// Le serveur répond avant l'arrivée du coup d'Alice : pour lui, c'est encore son tour.
	alice.client.playLast(1);
	alice.hidden = true;
	await alice.game.poll();
	await run(200);
	assert.deepEqual(alertsOf(alice), []);
});

test("un joueur parti pendant le coup de l'adversaire en entend la fin, une fois", async () => {
	const {
		computers: [alice, bob],
		run,
	} = await start();
	await run(100);
	alice.client.playLast(1);
	await run(200);
	alice.hidden = true;
	bob.client.playLast(2);
	await run(300);
	assert.equal(alertsOf(alice).length, 1);
	alice.hidden = false;
	await run(300);
	assert.equal(alertsOf(alice).length, 1, 'pas encore une fois à son retour');
	assert.equal(alice.isExpected, true);
});

test('le gagnant sait que la partie était trop courte', async () => {
	const {
		server,
		computers: [alice, bob],
		run,
	} = await start();
	server.isShort = true;
	await run(200, { play });
	bob.game.leave();
	await run(200);
	assert.deepEqual(alice.last('showTooShort'), []);
	assert.equal(bob.last('showTooShort'), undefined);
});

test("l'adversaire est parti : le joueur gagne", async () => {
	const {
		computers: [alice, bob],
		run,
	} = await start();
	await run(200, { play });
	bob.game.leave();
	await run(200);
	assert.equal(alice.client.screen, 'won');
	assert.deepEqual(alice.last('showResult'), [{ reason: 'left', won: true }]);
	assert.equal(await alice.game.poll(), false, 'plus de demandes');
});

test('Magmax donne les mêmes graines aux deux ordinateurs', async () => {
	const {
		computers: [alice, bob],
		run,
	} = await start({ game: 4 });
	await run(100);
	const [first, second] = [alice, bob].map(({ client }) => client.api.getSeeds());
	assert.deepEqual([first['2jI2'], second['2jI2']], [true, false]);
	assert.equal(first[']D+;'], 1234);
	assert.notEqual(first['=n);'], 1234);
	assert.deepEqual({ ...first, '2jI2': false }, second);
});

test("chaque joueur voit d'abord son chrono et sa couleur", async () => {
	const {
		computers: [alice, bob],
		run,
	} = await start();
	await run(100);
	assert.ok(alice.clocks[0] > alice.clocks[1] && bob.clocks[0] < bob.clocks[1]);
	alice.client.api.setColors(0xaa, 0xbb);
	bob.client.api.setColors(0xbb, 0xaa);
	assert.deepEqual(alice.last('showColors'), [[0xaa, 0xbb]]);
	assert.deepEqual(bob.last('showColors'), [[0xbb, 0xaa]]);
});

test("l'adversaire ne peut que jouer", async () => {
	const {
		server,
		computers: [alice],
		run,
	} = await start();
	await run(100);
	const { init } = alice.client;
	server.sent[2].push(
		JSON.stringify([
			0,
			[['set', 'winner', 1], ['set', '__proto__', 1], ['init', ['Init', 0, 'x']], ['timeover', 2], ['other']],
		]),
	);
	await run(100);
	assert.equal(alice.client.init, init);
	assert.equal(alice.client.screen, null);
	assert.equal(alice.client.canPlay, true);
});

test("les messages sont renvoyés après une erreur de réseau, une fois et dans l'ordre", async t => {
	t.mock.timers.enable({ apis: ['setTimeout'] });
	const received = [];
	let failures = 2;
	const outbox = new Outbox(
		async (position, payload) => {
			if (failures-- > 0) {
				throw new Error('network');
			}
			received.push([position, JSON.parse(payload)]);
		},
		() => 7.4,
	);
	outbox.add(['a']);
	outbox.add(['b']);
	await settle();
	outbox.add(['c']);
	for (let i = 0; i < 3; i++) {
		await settle();
		t.mock.timers.tick(1000);
	}
	await outbox.flush();
	assert.deepEqual(received, [
		[0, [7, [['a'], ['b']]]],
		[1, [7, [['c']]]],
	]);
});

test("le temps de réflexion de l'adversaire n'est pas rejoué", () => {
	const applied = [];
	const replay = new Replay(item => applied.push(item));
	replay.start();
	replay.add([0, []]);
	replay.add([120_000, [['data', 1]]]);
	for (let ms = 0; ms < 9_900; ms += 100) {
		replay.tick(100);
	}
	assert.equal(applied.length, 0);
	replay.tick(100);
	assert.equal(applied.length, 1);
});

test('un enregistrement montre toute la partie', async () => {
	const {
		computers: [, bob],
		run,
		watch,
	} = await start();
	await run(1500, { play });
	const television = await watch();
	await television.run(1500);

	const { client } = television;
	assert.equal(client.moves.length, 5);
	assert.deepEqual(client.moves, bob.client.moves);
	assert.deepEqual(client.init, bob.client.init);
	assert.equal(client.collisions, 0);
	assert.deepEqual([client.screen, client.text], ['watched', 'Alice a vaincu Bob !']);
	assert.deepEqual(television.all('showResult'), [[{ reason: 'finished', winner: 1 }]]);
	assert.equal(television.all('showStart').length, 1);
	assert.equal(await television.spectator.poll(), false, 'plus de demandes');
});

test('un enregistrement de la première version du site se lit encore', async () => {
	const { server, watch } = await start();
	const init = ['Init', 0, 0.5, 1234];
	server.log = [
		[1, 0, [0, [['init', init, null]]]],
		// La fin du tour venait après l'animation, dans un autre message.
		[
			1,
			2000,
			[
				2000,
				[
					['set', 'lastAction', 1],
					['set', 'turn', 2],
					['set', 'turnDone', 1],
					['data', ['Write', 1, 7], false],
				],
			],
		],
		[
			1,
			3500,
			[
				1500,
				[
					['set', 'locked', false],
					['data', null, true],
					['set', 'turnDone', null],
				],
			],
		],
		[
			2,
			5000,
			[
				1500,
				[
					['set', 'turn', 1],
					['data', ['Write', 1, 8], true],
				],
			],
		],
	];
	const television = await watch();
	await television.run(400);
	assert.deepEqual(television.client.moves, [
		[1, 7],
		[2, 8],
	]);
	assert.deepEqual(television.all('showTurn'), [[true], [false]]);
});

test('une partie en cours se regarde', async () => {
	const {
		computers: [alice],
		run,
		watch,
	} = await start();
	const television = await watch();
	await television.run(50);
	assert.equal(television.client.init, undefined, "personne n'est prêt");
	await run(200, { play });
	await television.run(1500);
	assert.ok(alice.client.moves.length > 1 && alice.client.moves.length < 5);
	assert.deepEqual(television.client.moves, alice.client.moves);
	assert.deepEqual(television.all('showResult'), []);
	await run(1200, { play });
	await television.run(1500);
	assert.equal(television.client.moves.length, 5);
	assert.deepEqual(television.all('showResult'), [[{ reason: 'finished', winner: 1 }]]);
});

for (const [reason, text] of [
	['left', 'Bob a vaincu Alice !'],
	['timeout', "Alice n'a plus assez de temps ! Bob gagne la partie !"],
	['cancelled', null],
]) {
	test(`un enregistrement interrompu a une fin (${reason})`, async () => {
		const { server, run, watch } = await start();
		if (reason !== 'cancelled') {
			await run(200, { play });
		}
		const winner = reason === 'cancelled' ? null : 2;
		server.end = { reason, winner };
		const television = await watch();
		await television.run(800);
		assert.deepEqual(television.all('showResult'), [[{ reason, winner }]]);
		assert.equal(television.client.text, text);
	});
}

test('un spectateur ne change rien et saute les attentes', async () => {
	const {
		server,
		computers: [alice],
		run,
		watch,
	} = await start();
	await run(450);
	alice.client.playLast(1);
	await run(100);
	const television = await watch();
	await television.run(150);
	assert.equal(television.client.moves.length, 0);
	television.spectator.skip();
	await television.run(1);
	assert.equal(television.client.moves.length, 1);

	const { length } = server.log;
	await television.run(100);
	assert.equal(television.client.api.isMyTurn(), true, 'le joueur de ce côté doit jouer');
	assert.equal(television.client.canPlay, false);
	television.client.play(2);
	television.client.playLast(3);
	television.spectator.skip();
	await television.run(100);
	assert.equal(server.log.length, length);
	assert.equal(television.client.moves.length, 1);
	assert.deepEqual(television.all('showResult'), [], 'rien à sauter : la partie continue');
});

test("l'enregistrement a les chronos et les graines des joueurs", async () => {
	const {
		computers: [alice, bob],
		run,
		watch,
	} = await start({ game: 4 });
	await run(100);
	alice.client.playLast(1);
	await run(100);
	const television = await watch();
	await television.run(400);
	assert.deepEqual(television.client.api.getSeeds(), bob.client.api.getSeeds());
	const [first, last] = [television.all('showClocks').at(0)[0], television.all('showClocks').at(-1)[0]];
	assert.deepEqual(first, [300_000, 300_000]);
	assert.equal(last[0], 300_000, 'le second joueur est à gauche');
	assert.ok(last[1] < 298_000 && last[1] > 296_000, `${last[1]}`);
});

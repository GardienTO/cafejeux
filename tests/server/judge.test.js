import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { Court } from '../../server/judge/court.js';
import * as games from '../../public/js/play/games.js';
import { judge } from '../../server/game/judge.mjs';

/** Une partie honnête de chaque jeu, telle que les joueurs l'ont envoyée : `[seat, [delay, items]]` */
const RECORDED = JSON.parse(await readFile(new URL('../support/recorded-games.json', import.meta.url), 'utf8'));

/** Ce qu'un tricheur pourrait envoyer en pleine partie, d'après son dernier coup et d'après l'honnête. */
const FORGED = {
	AMONITE: ({ last }) => last,
	CRUMBLE: () => ['Move', 4, [0]],
	EXPANZ: ({ last }) => last,
	FERME: ({ last }) => last,
	HORDES: ({ last }) => last,
	MAGMAX: ({ last }) => last,
	MARBIL: ({ next }) =>
		next.toSpliced(
			4,
			1,
			next[4].map(([x, y]) => [300 - x, y]),
		),
	QUAT: ({ last }) => last,
	TRIFUS: ({ last }) => last,
};

const findMove = ([, [, items]]) => items.find(([type]) => type === 'data')?.[1];
const asText = messages => messages.map(([seat, payload]) => [seat, JSON.stringify(payload)]);

function open(court, name, duel = name) {
	const recorded = RECORDED[games[name]];
	const [, data, seeds] = recorded[0][1][1][0];
	const start = JSON.stringify({ data, seeds });
	return {
		recorded,
		rule: messages => court.rule({ duel, game: games[name], options: [], start, messages: asText(messages) }),
	};
}

for (const name of Object.keys(FORGED)) {
	test(`${name.toLowerCase()} : une partie honnête est permise, un coup forgé non`, async () => {
		const { recorded, rule } = open(new Court(), name);
		const middle = recorded.findIndex((message, i) => i > recorded.length / 2 && findMove(message));
		for (let count = 1; count < recorded.length; count++) {
			if (count - 1 === middle) {
				const known = recorded.slice(0, middle);
				const [seat, [delay]] = recorded[middle];
				const last = findMove(known.findLast(message => message[0] === seat && findMove(message)));
				const move = FORGED[name]({ last, next: findMove(recorded[middle]) });
				for (const items of [
					[['data', move, null]],
					[
						['set', 'turn', 3 - seat],
						['data', move, true],
					],
				]) {
					assert.deepEqual(await rule([...known, [seat, [delay, items]]]), { verdict: 'refused', result: null });
				}
			}
			assert.equal((await rule(recorded.slice(0, count))).verdict, 'allowed', `message ${count}`);
		}
		const { verdict, result } = await rule(recorded);
		assert.equal(verdict, 'allowed');
		assert.ok([0, 1, 2].includes(result));
	});
}

test('les joueurs ne choisissent ni le début, ni la fin de leur tour', async () => {
	const {
		recorded: [init, first],
		rule,
	} = open(new Court(), 'QUAT');
	const [, [, [, [, move]]]] = first;
	assert.equal((await rule([[1, [0, [['init', init[1][1][0][1], [1, 2]]]]]])).verdict, 'refused');
	assert.equal((await rule([init, [1, [0, [['data', move, null]]]]])).verdict, 'refused');
	assert.equal((await rule([init, [2, first[1]]])).verdict, 'refused');
	assert.equal((await rule([init, first])).verdict, 'allowed');
});

test("le juge croit le site, quoi qu'il ait vu avant", async () => {
	const { recorded, rule } = open(new Court(), 'TRIFUS');
	const { verdict } = await rule(recorded.slice(0, 5));
	assert.equal(verdict, 'allowed');
	// Le site n'a pas pu garder les derniers messages : le joueur les renvoie, ou envoie autre chose.
	assert.equal((await rule(recorded.slice(0, 5))).verdict, 'allowed');
	assert.equal((await rule(recorded.slice(0, 3))).verdict, 'allowed');
	assert.equal((await rule(recorded.slice(0, 8))).verdict, 'allowed');
});

test("un joueur qui insiste n'est plus écouté", async () => {
	const { recorded, rule } = open(new Court(), 'QUAT');
	const known = recorded.slice(0, 3);
	const [seat] = recorded[3];
	for (let i = 0; i < 5; i++) {
		assert.equal((await rule([...known, [seat, [i, [['data', ['Set', 1, 0, 0, 0, 0], null]]]]])).verdict, 'refused');
	}
	assert.equal((await rule(recorded.slice(0, 4))).verdict, 'refused');
});

test("le juge ne dit rien de ce qu'il ne peut pas suivre", async () => {
	const miniwar = open(new Court(), 'MINIWAR');
	assert.deepEqual(await miniwar.rule(miniwar.recorded.slice(0, 4)), { verdict: 'unknown', result: null });

	const log = [];
	const { recorded, rule } = open(new Court({ log: text => log.push(text) }), 'QUAT');
	// Messages venus avant le début du juge, et qu'il aurait refusés.
	const forbidden = [
		1,
		[
			0,
			[
				['set', 'turn', 2],
				['data', ['Set', 1, 0, 0, 0, 1], true],
			],
		],
	];
	assert.equal((await rule([recorded[0], forbidden, recorded[2]])).verdict, 'unknown');
	assert.equal((await rule(recorded.slice(0, 3))).verdict, 'unknown');
	assert.equal(log.length, 1);
});

test('les plus anciennes parties sont oubliées, et rejouées si elles continuent', async () => {
	let now = 0;
	const court = new Court({ now: () => now });
	const first = open(court, 'QUAT', 'first');
	await first.rule(first.recorded.slice(0, 3));
	now += 20 * 60_000;
	await open(court, 'QUAT', 'second').rule(first.recorded.slice(0, 1));
	assert.equal((await first.rule(first.recorded.slice(0, 4))).verdict, 'allowed');
});

test('le début de tous les jeux est tiré', async () => {
	const court = new Court();
	for (const [name, recorded] of Object.entries(games).map(([key, id]) => [key, RECORDED[id]])) {
		if (recorded === undefined) {
			// Ce jeu ne se joue pas en ligne.
			continue;
		}
		const [, [, [[, data]]]] = recorded[0];
		const starts = await Promise.all([1, 2].map(() => court.start({ game: games[name], options: [] })));
		for (const start of starts) {
			assert.equal(start.data.length, data.length, name);
			assert.deepEqual(
				start.data.map(value => typeof value),
				data.map(value => typeof value),
				name,
			);
		}
	}
});

test('le juge répond depuis son propre fil', async () => {
	const start = await judge.start(games.QUAT, []);
	const { data, seeds } = JSON.parse(start);
	const init = JSON.stringify([0, [['init', data, seeds]]]);
	const duel = { id: 'd', gameId: games.QUAT, options: [], start };
	assert.deepEqual(await judge.rule(duel, [[1, init]]), { verdict: 'allowed', result: null });
	assert.deepEqual(await judge.rule(duel, [[1, init]]), { verdict: 'allowed', result: null });
	assert.deepEqual(await judge.rule({ ...duel, start: null }, [[1, init]]), { verdict: 'unknown', result: null });
});

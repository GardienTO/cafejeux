import assert from 'node:assert/strict';
import { test } from 'node:test';
import { playGame, startOnlineMatch } from './match.js';

const TEXTS = {
	1: 'Alice a vaincu Bob !',
	2: 'Bob a vaincu Alice !',
	null: "Alice et Bob n'ont pas pu se départager !",
};
/** La partie d'un spectateur va bien plus vite : personne n'attend les joueurs. */
const SPECTATOR_IMAGES = 20;

/** Partie entière entre deux ordinateurs, vue par un spectateur : tous doivent voir la même fin. */
export function testWholeGame(file, seed) {
	test(`${file} : une partie entière`, async () => {
		const match = await startOnlineMatch(file, { seed });
		await match.wait(120);
		await playGame(file, match, { seed });
		await match.wait(200);

		const { server, clients } = match;
		assert.deepEqual(
			clients.flatMap(({ errors }) => errors),
			[],
		);
		assert.equal(server.end?.reason, 'finished');
		const { winner } = server.end;
		const screens = winner === null ? ['draw', 'draw'] : [1, 2].map(seat => (seat === winner ? 'won' : 'lost'));
		assert.deepEqual(
			clients.map(({ screen }) => screen),
			screens,
		);

		const television = await match.watch();
		for (let i = 0; i < 4000 && television.client.screen === null; i++) {
			television.spectator.skip();
			await television.run(SPECTATOR_IMAGES);
		}
		assert.deepEqual(television.client.errors, []);
		assert.equal(television.client.text, TEXTS[winner]);
	});
}

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { judge } from '../../server/game/judge.mjs';
import { GAMES, playGame, startOnlineMatch } from '../support/match.js';

const OPTIONS = [true, true, true];

/** Vrais clients, avec le début tiré par le juge ; les autres jeux sont dans judge.test.js. */
for (const [file, seed] of [
	['hordes', 2],
	['crumble', 3],
]) {
	test(`${file} : le juge voit la même partie que les navigateurs`, async () => {
		const game = GAMES[file];
		let start;
		let match;
		// Environ une partie de Hordes sur cent n'a pas de fin : le gagnant a joué son dernier coup sur son propre piège,
		// et le programme d'origine en attend un de plus. Ces joueurs cliquent au hasard : un autre début donne une autre
		// partie.
		for (let draw = 0; draw < 3 && !match?.server.end; draw++) {
			start = await judge.start(game, OPTIONS);
			match = await startOnlineMatch(file, { seed, options: OPTIONS, start });
			await playGame(file, match, { seed, pause: 6 });
			await match.wait(200);
		}

		const messages = match.server.log.map(([seat, , message]) => [seat, JSON.stringify(message)]);
		let ruling = null;
		for (let count = 1; count <= messages.length; count++) {
			ruling = await judge.rule({ id: 'd', gameId: game, options: OPTIONS, start }, messages.slice(0, count));
			assert.equal(ruling.verdict, 'allowed', `message ${count}: ${messages[count - 1]}`);
		}
		assert.ok(messages.length > 10);
		assert.deepEqual(match.server.end, { reason: 'finished', winner: ruling.result || null });
	});
}

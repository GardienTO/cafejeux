import * as ids from '../../public/js/play/games.js';
import { Bridge } from '../../public/js/play/bridge.js';
import { GameClient } from '../../public/js/play/client/game-client.js';
import { RobotTable } from '../../public/js/duel/robot-table.js';
import { Computer, IMAGE_MS, settle, startDuel } from './duel.js';
import { TWENTIETHS, loadLibrary } from './stage.js';

const SIZE = 300;
const SCREENS = { 1: 'won', 2: 'lost', 3: 'draw', 4: 'watched' };

export const GAMES = Object.fromEntries(Object.entries(ids).map(([name, id]) => [name.toLowerCase(), id]));

/** Les mêmes nombres à chaque fois, pour revoir un échec. */
export function createRandom(seed) {
	let value = seed;
	return () => {
		value = (Math.imul(value, 1103515245) + 12345) & 0x7fffffff;
		return value / 0x80000000;
	};
}

/** Client d'un vrai jeu, sans navigateur. */
class RealClient extends GameClient {
	errors;
	screen = null;
	text = null;

	static async open(file, { bridge, player, names = ['Alice', 'Bob'], options = [], seed = 1, maxRun }) {
		const files = { game: await loadLibrary(`games/${file}`), endScreen: await loadLibrary('end-screen') };
		const errors = [];
		const client = new RealClient({ bridge, game: GAMES[file], player, names, options }, files, {
			host: { report: error => errors.push(error) },
			random: createRandom(seed * 10 + player),
			maxRun,
		});
		return Object.assign(client, { errors });
	}

	showEnd(screen, text) {
		this.screen = SCREENS[screen];
		this.text = text;
		super.showEnd(screen, text);
	}

	image() {
		this.stage.advance(IMAGE_MS);
	}

	move(x, y) {
		this.stage.interrupt(() => this.stage.pointer.move(x * TWENTIETHS, y * TWENTIETHS));
		return this.stage.pointer.cursor === 'pointer';
	}

	press() {
		this.stage.interrupt(() => this.stage.pointer.press());
	}

	release() {
		this.stage.interrupt(() => this.stage.pointer.release());
	}

	hold(key, isHeld) {
		this.stage.interrupt(() => (isHeld ? this.stage.keyboard.press(key) : this.stage.keyboard.release(key)));
	}
}

export async function startMatch(file, { options, seed } = {}) {
	const events = [];
	const clients = {};
	const page = {
		names: ['Alice', 'Bob'],
		client: player => clients[player],
		...Object.fromEntries(
			['start', 'showTurn', 'showColors', 'showInfos', 'addMessage', 'win', 'over'].map(name => [
				name,
				(...values) => events.push([name, ...values]),
			]),
		),
	};
	const bridge = new Bridge(page);
	for (const player of [1, 2]) {
		clients[player] = await RealClient.open(file, { bridge, player, options, seed });
	}
	return {
		bridge,
		clients: Object.values(clients),
		events,
		last: name => events.findLast(([event]) => event === name)?.slice(1),

		get active() {
			return clients[bridge.turn];
		},

		async wait(images) {
			for (let image = 0; image < images; image++) {
				clients[1].image();
				clients[2].image();
			}
		},
	};
}

export async function startOnlineMatch(file, { options, seed, maxRun, start } = {}) {
	const duel = await startDuel(settings => RealClient.open(file, { ...settings, options, seed, maxRun }), start);
	return {
		...duel,
		clients: duel.computers.map(({ client }) => client),

		/** Null pendant qu'un coup est en route. */
		get active() {
			return duel.computers.find(({ isExpected }) => isExpected)?.client ?? null;
		},

		wait: images => duel.run(images),
	};
}

export async function startRobotMatch(file, { options = [], level = 1, seed, seat = 1 } = {}) {
	const log = [];
	let victories = 0;
	const table = new RobotTable({
		game: GAMES[file],
		level,
		seat,
		name: 'Alice',
		options,
		files: { game: await loadLibrary(`games/${file}`), endScreen: await loadLibrary('end-screen') },
		onVictory: () => victories++,
		random: createRandom(seed),
	});
	const { news, send, ...others } = table.server;
	const server = {
		...others,
		async news(...values) {
			const answer = await news(...values);
			log.push(...answer.messages.map(message => [3 - seat, JSON.stringify(message)]));
			return answer;
		},
		async send(id, position, payload) {
			log.push([seat, payload]);
			return send(id, position, payload);
		},
	};
	const computer = new Computer({ for: () => server }, seat, null);
	computer.client = await RealClient.open(file, { bridge: computer.game.bridge, player: seat, options, seed });
	let image = 0;
	return {
		computer,
		clients: [computer.client],
		/** Ce que les deux joueurs ont envoyé, dans l'ordre vu par le joueur : leur place et le message. */
		log,

		get victories() {
			return victories;
		},

		get active() {
			return computer.isExpected ? computer.client : null;
		},

		async wait(images) {
			for (const end = image + images; image < end; image++) {
				table.tick(IMAGE_MS);
				computer.image(image);
				await settle();
			}
		},
	};
}

/**
 * @param {object} [options]
 * @param {number} [options.steps] abandon après ce nombre de pas
 * @param {number} [options.pause] images entre deux clics
 * @return {Promise<number>} nombre de pas
 */
export async function playGame(file, match, { seed = 1, steps = 1500, pause = 12 } = {}) {
	const play = { amonite: moveShell, miniwar: moveCosmo, boum: shoot }[file] ?? clickAtRandom;
	const random = createRandom(seed);
	let count = 0;
	while (count < steps && match.clients.some(({ screen }) => screen === null)) {
		if (match.active === null) {
			await match.wait(10);
		} else {
			await play(match, match.active, { random, pause });
			count++;
		}
	}
	return count;
}

async function click(match, client, images = 1) {
	await match.wait(1);
	client.press();
	await match.wait(images);
	client.release();
	await match.wait(1);
}

/** Appuie là où la souris devient une main, et parfois ailleurs. */
async function clickAtRandom(match, client, { random, pause }) {
	for (let attempt = 0; attempt < 40 && !client.move(random() * SIZE, random() * SIZE); attempt++);
	await click(match, client);
	await match.wait(pause);
}

const HEXAGONS = Array.from({ length: 9 }, (_, column) => {
	const length = 9 - Math.abs(column - 4);
	return Array.from({ length }, (_, i) => [37.5 + 28.2 * column, 151 + 32.3 * (i - (length - 1) / 2)]);
}).flat();

/** Prend un coquillage et le pose au plus près des autres. */
async function moveShell(match, client, { random, pause }) {
	const shells = HEXAGONS.filter(cell => client.move(...cell));
	if (shells.length > 0) {
		const shell = shells[Math.floor(random() * shells.length)];
		const middle = [0, 1].map(axis => shells.reduce((sum, cell) => sum + cell[axis], 0) / shells.length);
		const distance = ([x, y]) => Math.hypot(x - middle[0], y - middle[1]);
		for (const cell of HEXAGONS.toSorted((a, b) => distance(a) - distance(b))) {
			client.move(...shell);
			await click(match, client);
			client.move(...cell);
			await click(match, client);
			if (match.active !== client || client.screen !== null) {
				break;
			}
		}
	}
	await match.wait(pause);
}

/** Place les « cosmos », puis se sert de leurs armes au hasard et finit le tour. */
async function moveCosmo(match, client, { random, pause }) {
	const place = () => [random() * SIZE, 40 + random() * 230];
	const isInHand = () => client.stage.pointer.cursor === 'pointer';
	client.move(150, 150);
	await match.wait(30);
	if (client.move(150, 20)) {
		await click(match, client);
		// La vue suit la souris près des bords.
		client.move(150, 150);
		await match.wait(30);
		for (let attempt = 0; attempt < 200 && !isInHand(); attempt++) {
			client.move(70 + random() * 160, 70 + random() * 110);
			await match.wait(2);
		}
		await click(match, client);
		await match.wait(60);
		return;
	}
	// La petite carte déplace la vue.
	if (random() < 0.3) {
		client.move(5 + random() * 115, 190 + random() * 80);
	} else {
		for (let attempt = 0; attempt < 10 && !client.move(...place()); attempt++);
	}
	// Garder le bouton enfoncé donne plus de force aux tirs.
	await click(match, client, 1 + Math.floor(random() * 30));
	await match.wait(pause);
	if (random() < 0.1) {
		client.move(290, 290);
		await click(match, client);
	}
}

/** Choisit le terrain, marche, vise et saute. Boum ne dit pas ses tours : un seul des clients répond. */
async function shoot(match, client, { random, pause }) {
	if (client.move(180, 150)) {
		await click(match, client);
	} else {
		const key = [37, 38, 39, 40, 32][Math.floor(random() * 5)];
		match.clients.forEach(one => one.hold(key, true));
		await match.wait(5 + Math.floor(random() * 20));
		match.clients.forEach(one => one.hold(key, false));
	}
	await match.wait(pause);
}

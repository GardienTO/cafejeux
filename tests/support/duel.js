import assert from 'node:assert/strict';
import { SPECTATOR } from '../../public/js/play/bridge.js';
import { DuelGame } from '../../public/js/duel/game.js';
import { Spectator } from '../../public/js/duel/spectator.js';

export const IMAGE_MS = 25;
const IMAGES_PER_POLL = 40;
const NAMES = ['Alice', 'Bob'];

export const settle = () => new Promise(resolve => setImmediate(resolve));

/** Fait comme DuelController, pour un seul duel. */
class FakeServer {
	sent = { 1: [], 2: [] };
	log = [];
	now = 0;
	claims = {};
	end = null;
	isShort = false;
	turn = 1;

	for(seat) {
		const opponent = 3 - seat;
		return {
			news: async (id, from) => ({
				messages: this.sent[opponent].slice(from).map(payload => JSON.parse(payload)),
				state: { turn: this.turn, started: true, time: [300_000, 200_000], end: this.end, isShort: this.isShort },
			}),
			send: async (id, position, payload) => {
				assert.equal(position, this.sent[seat].length);
				this.sent[seat].push(payload);
				this.log.push([seat, this.now, JSON.parse(payload)]);
				if (JSON.parse(payload)[1].some(([type, name]) => type === 'set' && name === 'turn')) {
					this.turn = opponent;
				}
			},
			claim: async (id, won) => {
				this.claims[seat] = won;
				if (Object.keys(this.claims).length === 2) {
					const winner = [1, 2].find(player => this.claims[player]) ?? null;
					this.end = { reason: 'finished', winner };
				}
			},
			dispute: async () => (this.end ??= { reason: 'disputed', winner: null }),
			leave: () => (this.end = { reason: 'left', winner: opponent }),
		};
	}

	forSpectators() {
		return {
			recording: async (id, from) => ({
				messages: this.log.slice(from),
				state: {
					winner: this.end?.winner ?? [1, 2].find(seat => this.claims[seat]) ?? null,
					end: this.end?.reason ?? null,
				},
			}),
		};
	}
}

function record(events, names) {
	return Object.fromEntries(names.map(name => [name, (...values) => events.push([name, ...values])]));
}

export class Computer {
	client = null;
	hidden = false;
	events = [];

	constructor(server, seat, start) {
		const view = {
			client: () => this.client,
			isHidden: () => this.hidden,
			showClocks: clocks => (this.clocks = clocks),
			...record(this.events, [
				'showTurn',
				'showColors',
				'showInfos',
				'addMessage',
				'playSound',
				'alertTurn',
				'showOver',
				'showResult',
				'showTooShort',
			]),
		};
		this.seat = seat;
		const duel = { id: 'd', seat, names: NAMES, start: seat === 1 ? start : null };
		this.game = new DuelGame({ duel, server: server.for(seat), view });
	}

	/** Les jeux et requestAnimationFrame s'arrêtent dans un onglet caché, contrairement aux requêtes. */
	image(number) {
		if (!this.hidden) {
			this.client.image();
			this.game.tick(IMAGE_MS);
		}
		if (number % IMAGES_PER_POLL === 0) {
			this.game.poll();
		}
	}

	last(name) {
		return this.events.findLast(([event]) => event === name)?.slice(1);
	}

	/** La page dit que ce joueur doit jouer ; le premier tour n'est pas annoncé. */
	get isExpected() {
		return this.last('showTurn')?.[0] ?? this.seat === 1;
	}
}

class Television {
	client = null;
	events = [];

	constructor(server) {
		const view = {
			client: () => this.client,
			...record(this.events, [
				'showStart',
				'showTurn',
				'showColors',
				'showInfos',
				'addMessage',
				'showClocks',
				'showResult',
			]),
		};
		this.spectator = new Spectator({ recording: { id: 'd', names: NAMES }, server: server.forSpectators(), view });
	}

	async run(images) {
		for (let image = 0; image < images; image++) {
			this.client.image();
			this.spectator.tick(IMAGE_MS);
			if (image % IMAGES_PER_POLL === 0) {
				this.spectator.poll();
			}
			await settle();
		}
	}

	all(name) {
		return this.events.filter(([event]) => event === name).map(([, ...values]) => values);
	}
}

/**
 * @param {function(object): object|Promise<object>} createClient reçoit le pont et le numéro du joueur
 * @param {string|null} [start] début tiré par le serveur, en JSON
 */
export async function startDuel(createClient, start = null) {
	const server = new FakeServer();
	const computers = [new Computer(server, 1, start), new Computer(server, 2, start)];
	for (const computer of computers) {
		computer.client = await createClient({ bridge: computer.game.bridge, player: computer.seat });
	}
	let image = 0;
	return {
		server,
		computers,

		/**
		 * @param {object} [options]
		 * @param {function(Computer, number)} [options.play] appelée à chaque image pour chaque ordinateur devant son
		 *   joueur
		 * @param {number[]} [options.first] première image de chaque ordinateur
		 */
		async run(count, { play = () => {}, first = [0, 0] } = {}) {
			for (const end = image + count; image < end; image++) {
				server.now = image * IMAGE_MS;
				for (const [i, computer] of computers.entries()) {
					if (image >= first[i]) {
						computer.image(image);
						if (!computer.hidden) {
							play(computer, image);
						}
					}
				}
				await settle();
			}
		},

		async watch() {
			const television = new Television(server);
			television.client = await createClient({ bridge: television.spectator.bridge, player: SPECTATOR });
			return television;
		},
	};
}

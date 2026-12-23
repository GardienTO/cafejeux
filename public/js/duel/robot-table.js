/**
 * Robot à la place de l'adversaire, quand personne ne vient. Tout reste dans cette page : le site ne voit pas les coups
 * de cette partie, qui ne coûte rien et ne compte pas. Pour DuelGame rien ne change : il parle à un serveur, qui est
 * ici. Le robot a son propre DuelGame et son propre client, jamais dessiné.
 */
import { GameClient } from '../play/client/game-client.js';
import { Robot } from '../play/robots/index.js';
import { DuelGame } from './game.js';

const ROBOT_NAME = 'Robot';
const ID = 'robot';
const MAX_FRAME_MS = 250;
const POLL_MS = 250;

/** Fait comme DuelController, pour un seul duel et sans chronos. */
class LocalServer {
	#sent = { 1: [], 2: [] };
	#turn = 1;
	#claims = {};
	#end = null;
	#onVictory;

	/** `onVictory(seat)` est appelée dès qu'un joueur voit qu'il a gagné : il peut quitter la page aussitôt. */
	constructor(onVictory) {
		this.#onVictory = onVictory;
	}

	/** @param {1|2} seat */
	for(seat) {
		const opponent = 3 - seat;
		return {
			news: async (id, from) => ({
				messages: this.#sent[opponent].slice(from).map(payload => JSON.parse(payload)),
				state: { turn: this.#turn, started: true, end: this.#end },
			}),
			send: async (id, position, payload) => {
				this.#sent[seat].push(payload);
				const turn = JSON.parse(payload)[1].findLast(([type, name]) => type === 'set' && name === 'turn');
				this.#turn = turn?.[2] ?? this.#turn;
			},
			claim: async (id, won) => {
				this.#claims[seat] = won;
				if (won && this.#end === null) {
					this.#onVictory(seat);
				}
				// L'autre regarde peut-être encore le dernier coup.
				if (opponent in this.#claims) {
					this.#stop('finished', [1, 2].find(one => this.#claims[one]) ?? null);
				}
			},
			dispute: async () => this.#stop('disputed', null),
			leave: () => this.#stop('left', opponent),
		};
	}

	#stop(reason, winner) {
		this.#end ??= { reason, winner };
	}
}

const NOTHING = Object.fromEntries(
	['showTurn', 'showColors', 'showInfos', 'addMessage', 'playSound', 'alertTurn', 'showClocks', 'showOver', 'showResult'].map(
		name => [name, () => {}],
	),
);

export class RobotTable {
	duel;
	server;
	#robotGame;
	#client;
	#robot;
	#sincePoll = 0;
	#hasFailed = false;

	/**
	 * @param {object} settings
	 * @param {number} settings.game voir js/play/games.js
	 * @param {number} settings.level voir js/play/robots/choices.js
	 * @param {1|2} settings.seat celle du joueur
	 * @param {boolean[]} settings.options
	 * @param {function()} settings.onVictory
	 * @param {function(): number} [settings.random]
	 */
	constructor({ game, level, seat, name, options, files, onVictory, random = Math.random }) {
		const robotSeat = 3 - seat;
		const names = seat === 1 ? [name, ROBOT_NAME] : [ROBOT_NAME, name];
		const local = new LocalServer(winner => winner === seat && onVictory());
		this.duel = { id: ID, seat, names, options, start: null, opponent: null };
		this.server = local.for(seat);
		this.#robotGame = new DuelGame({
			duel: { ...this.duel, seat: robotSeat },
			server: local.for(robotSeat),
			view: { ...NOTHING, client: () => this.#client, isHidden: () => false },
		});
		const settings = { game, player: robotSeat, names, options, bridge: this.#robotGame.bridge };
		// Ce que certains jeux gardent appartient au joueur.
		const store = { read() {}, write() {} };
		this.#client = new GameClient(settings, files, { host: { store }, random });
		this.#robot = new Robot({ ...settings, client: this.#client, level, random });
	}

	tick(elapsed) {
		if (this.#hasFailed) {
			return;
		}
		try {
			this.#play(Math.min(elapsed, MAX_FRAME_MS));
		} catch (error) {
			this.#fail(error);
		}
	}

	/** Le robot ne comprend plus sa partie : le joueur gagne, plutôt que d'attendre pour rien. */
	#fail(error) {
		console.error(error);
		this.#hasFailed = true;
		this.#robotGame.leave();
	}

	#play(elapsed) {
		this.#client.stage.advance(elapsed);
		this.#robotGame.tick(elapsed);
		this.#sincePoll += elapsed;
		if (this.#sincePoll >= POLL_MS) {
			this.#sincePoll = 0;
			this.#robotGame.poll().catch(error => this.#fail(error));
		}
		this.#robot.tick(elapsed);
	}
}

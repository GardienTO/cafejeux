import { SPECTATOR, WATCHED } from '../bridge.js';
import { CRUMBLE, HORDES, MAGMAX, MINIWAR } from '../games.js';
import { publish } from './names.js';

const SCREENS = { won: 1, lost: 2, draw: 3, watched: 4 };

/**
 * Fonctions appelées par les jeux pour parler à la page et à l'adversaire. Comme avec le serveur d'origine, tout arrive
 * sous forme de message, même ce que ce joueur vient de faire. Un jeu bloque ses messages pendant ses animations : ils
 * attendent, dans l'ordre, et chaque joueur voit la même partie à son rythme.
 */
export class GameApi {
	#client;
	#bridge;
	#game;
	#player;
	#side;
	#options;
	/** Ce que le jeu ne sait pas encore : des fonctions. */
	#inbox = [];
	/** Messages qui attendent sendQueue() ou la fin du tour. */
	#outbox = [];
	#isLocked = true;
	/** Null avant le premier tour, et quand ce joueur vient de finir le sien. */
	#isMyTurn = null;
	#result;
	#isLate = false;
	#isOver = false;

	/** @param {object} settings voir GameClient */
	constructor(client, { bridge, game, player, options }) {
		this.#client = client;
		this.#bridge = bridge;
		this.#game = game;
		this.#player = player;
		this.#side = player === SPECTATOR ? WATCHED : player;
		this.#options = options;
	}

	hasControl() {
		return this.#player !== SPECTATOR;
	}

	isMyTurn() {
		if (this.#result !== undefined) {
			return false;
		}
		// Hordes laisserait cliquer sur les places du tour d'avant pendant que les zombies bougent.
		return this.#game === HORDES && !this.isIdle ? null : this.#isMyTurn;
	}

	get isIdle() {
		return this.#isOver || (!this.#isLocked && this.#inbox.length === 0);
	}

	get result() {
		return this.#result;
	}

	/** Une partie quittée ne peut pas reprendre. */
	isReconnecting() {
		return false;
	}

	/** @param {unknown[]} [data] */
	endTurn(data) {
		if (!this.hasControl() || !this.#isMyTurn) {
			return;
		}
		this.#isMyTurn = null;
		if (data !== undefined && data !== null) {
			this.queueMessage(data);
		}
		const last = this.#outbox.pop() ?? null;
		this.sendQueue();
		this.#bridge.send(this.#player, last, true);
	}

	passTurn(turn) {
		this.#inbox.push(() => {
			this.#isMyTurn = turn === this.#side;
			this.#client.tell('onTurnDone');
		});
	}

	lockMessages(isLocked) {
		this.#isLocked = Boolean(isLocked);
	}

	sendMessage(data) {
		if (this.hasControl()) {
			this.#bridge.send(this.#player, this.#encode(data), false);
		}
	}

	queueMessage(data) {
		this.#outbox.push(this.#encode(data));
	}

	sendQueue() {
		if (this.hasControl()) {
			this.#outbox.forEach(data => this.#bridge.send(this.#player, data, false));
		}
		this.#outbox = [];
	}

	/** @param {unknown[]} data */
	receive(isMine, data) {
		this.#inbox.push(() => this.#client.tell('onMessage', isMine, this.#decode(data)));
	}

	update() {
		while (!this.#isLocked && this.#inbox.length > 0) {
			this.#inbox.shift()();
		}
	}

	/**
	 * Les deux joueurs partent des mêmes données. Les jeux apprennent avant à qui est le tour.
	 *
	 * @param {unknown[]} [data] choix de ce client. Boum n'en a pas : son premier joueur choisit plus tard
	 */
	start(data) {
		const shared = this.#bridge.start(this.#game, this.#player, this.#encode(data));
		this.passTurn(1);
		if (shared !== null) {
			this.receive(this.#side === 1, shared);
		}
	}

	/**
	 * Les messages sont du JSON simple, pour ce client aussi : chaque joueur voit la même chose. Crumble compare une
	 * direction à celles qu'il connaît : elle est remplacée par son numéro.
	 */
	#encode(data) {
		const isDirection = this.#game === CRUMBLE && Array.isArray(data?.[2]);
		return copy(isDirection ? data.with(2, [this.#client.directions.indexOf(data[2])]) : data);
	}

	#decode(data) {
		const isDirection = this.#game === CRUMBLE && Array.isArray(data[2]);
		const own = copy(data);
		return isDirection ? own.with(2, this.#client.directions[data[2][0]]) : own;
	}

	/** @param {boolean|null} isMine null pour un match nul */
	victory(isMine) {
		if (this.#result !== undefined) {
			return;
		}
		this.#result = isMine ?? null;
		if (isMine && this.hasControl()) {
			this.#bridge.win(this.#player);
		}
		this.#inbox.push(() => this.#client.tell('onVictory', this.#result));
	}

	gameOver() {
		if (this.#result !== undefined && !this.#isOver) {
			this.#isOver = true;
			this.#bridge.end();
			this.#client.showEnd(...(this.hasControl() ? this.#announce() : this.#describe()));
		}
	}

	/** @param {boolean} isLate à cause du temps */
	stop(winner, isLate) {
		if (!this.#isOver) {
			this.#isLate = isLate;
			this.#result = winner === null ? null : winner === this.#side;
			this.gameOver();
		}
	}

	#announce() {
		switch (this.#result) {
			case true:
				return [SCREENS.won, 'Vous avez vaincu votre adversaire !'];
			case false:
				return [SCREENS.lost, 'Vous avez été vaincu !'];
			default:
				return [SCREENS.draw, "Aucun joueur n'a pu remporter ce match !"];
		}
	}

	#describe() {
		const [first, second] = this.#client.names;
		if (this.#result === null) {
			return [SCREENS.watched, `${first} et ${second} n'ont pas pu se départager !`];
		}
		const [best, other] = this.#result === (this.#side === 1) ? [first, second] : [second, first];
		return [
			SCREENS.watched,
			this.#isLate ? `${other} n'a plus assez de temps ! ${best} gagne la partie !` : `${best} a vaincu ${other} !`,
		];
	}

	setColors(own, opponent) {
		this.#bridge.showColors(this.#player, own, opponent);
	}

	setInfos(html) {
		this.#bridge.showInfos(this.#player, html);
	}

	logMessage(html) {
		this.#bridge.addMessage(this.#player, html);
	}

	/** Les mêmes pour l'adversaire : le site les a déjà comparées. */
	getOptions() {
		const count = { [MAGMAX]: 3, [MINIWAR]: 6 }[this.#game] ?? 0;
		if (this.#options.length > 0) {
			return Array.from({ length: count }, (_, i) => Boolean(this.#options[i]));
		}
		// Miniwar n'utilise que son premier lieu quand les joueurs n'en ont pas d'autre en commun.
		const isEverywhere = this.#game !== MINIWAR || this.#client.random() >= 0.1;
		return new Array(count).fill(isEverywhere);
	}

	/** Magmax : une graine par joueur, et si celui-ci est le premier. */
	getSeeds() {
		const [first, second] = this.#bridge.seeds;
		return { '2jI2': this.#side === 1, ']D+;': first, '=n);': second };
	}

	/** Ne servait qu'aux auteurs des jeux. */
	print() {}
}

publish(GameApi, {
	endTurn: ';ptpb',
	gameOver: '7T4cF(',
	getOptions: '3qzMs',
	getSeeds: '9{3Mr',
	hasControl: '+4Z+[',
	isMyTurn: '4mok0',
	isReconnecting: '9UeAW',
	lockMessages: '5nwDR',
	logMessage: '-v*N((',
	print: '0oxy3',
	queueMessage: '] r3c',
	sendMessage: ',XIj,',
	sendQueue: '1dlZ]',
	setColors: '0UN5I',
	setInfos: '+*[ W',
	victory: '4[K{k',
});

function copy(data) {
	return data === undefined ? null : JSON.parse(JSON.stringify(data));
}

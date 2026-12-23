import { BOUM, CRUMBLE, EXPANZ, FERME, HORDES, MAGMAX, MINIWAR, PATURAGE, QUAT, TRIFUS, UTOPIZ } from './games.js';

export const SPECTATOR = 3;
/** Joueur dont les spectateurs partagent la vue. */
export const WATCHED = 2;

/** Couleurs des joueurs dans les jeux qui n'en donnent pas, ou des fausses. */
const FIXED_COLORS = { [MINIWAR]: [0xff0000, 0x5f8efe], [PATURAGE]: [0xfeb4b4, 0xbac0ff] };

/** Sur un écran partagé, jeux dont le panneau ne vient que du client du joueur actif. */
const ACTIVE_CLIENT_INFOS = [EXPANZ, CRUMBLE, QUAT, FERME, TRIFUS, PATURAGE, UTOPIZ];

/** Sur un écran partagé, jeux dont le panneau commence par « mon score » : à inverser pour le second joueur. */
const SWAPPED_SCORES = [EXPANZ, CRUMBLE, FERME, TRIFUS, HORDES, PATURAGE, UTOPIZ];

const SCORES = /(<div class="score0">)(.*?)(<\/div>.*?<div class="score1">)(.*?)(<\/div>)/s;

/** Fautes de frappe des jeux d'origine */
const CORRECTIONS = {
	[MAGMAX]: [
		['un missiles', 'un missile'],
		['tranversant', 'traversant'],
		['reperer', 'repérer'],
		['face a', 'face à'],
		['devié', 'dévié'],
		['grâce a', 'grâce à'],
		['desintegré', 'désintegré'],
		['eparpillé', 'éparpillé'],
	],
	[PATURAGE]: [
		['mouton<br', 'mouton,<br'],
		['.</p><p>D', ' ou<br/>d'],
	],
};

/**
 * Lien entre les clients des deux joueurs, à la place du serveur de jeu d'origine (docs/PROTOCOLE.md). Sur un écran
 * partagé, un seul pont sert les deux clients ; en ligne, chaque joueur a un pont et un client, et ce que l'un transmet
 * arrive à `receive()` de l'autre.
 *
 * Les deux parties doivent recevoir les messages dans le même ordre, alors que les joueurs peuvent en envoyer en même
 * temps : Hordes finit ses coups par un message envoyé après le tour. Le joueur dont c'est le tour décide : ce que
 * l'autre envoie attend qu'il dise l'avoir reçu, ou qu'il passe le tour sans l'avoir vu.
 */
export class Bridge {
	#page;
	#seat;
	#relay;
	#present = new Set();
	#game = 0;
	/** D'où partent les deux parties : `{ data, seeds }` */
	#start = null;
	#turn = 1;
	/** Messages envoyés hors de son tour, dont la place n'est pas encore connue : `[isMine, data]` */
	#waiting = [];

	/**
	 * Les textes de `page` sont en HTML, en partie faits par l'adversaire. `seat` est le numéro du seul joueur de cette
	 * page, null quand les deux y sont. `start` est le début tiré par le serveur ; sans lui, le premier client choisit.
	 */
	constructor(page, { seat = null, relay = () => {}, start = null } = {}) {
		this.#page = page;
		this.#start = seat === 1 ? start : null;
		this.#seat = seat;
		this.#relay = relay;
	}

	/** Applique ce qu'a transmis le pont d'un joueur. Les éléments inconnus viennent d'anciens enregistrements. */
	receive([type, ...fields], sender = 3 - this.#seat) {
		if (type === 'init' && this.#start === null) {
			this.#start = { data: fields[0], seeds: fields[1] };
		} else if (type === 'set' && fields[0] === 'turn') {
			this.#setTurn(fields[1]);
		} else if (type === 'data') {
			this.#receiveData(sender, ...fields);
		} else if (type === 'echo') {
			this.#deliverWaiting(1);
		}
	}

	stop(winner, isLate = false) {
		this.#page.client(this.#seat).stop(winner, isLate);
	}

	/**
	 * À appeler jusqu'à ce qu'elle rende true : le second client part des données du premier, qui l'attend quand les deux
	 * sont sur cette page.
	 */
	isReady(player) {
		this.#present.add(player);
		return player === 1 ? this.#seat !== null || this.#present.has(2) : this.#start !== null;
	}

	/**
	 * @param {unknown[]|null} data ce d'où le client voudrait partir
	 * @return {unknown[]|null} ce dont il doit partir, le même pour les deux
	 */
	start(game, player, data) {
		this.#game = game;
		if (player === 1) {
			this.#start ??= createStart(game, data);
			this.#relay(['init', this.#start.data, this.#start.seeds]);
		}
		if (this.#seat !== null || player === 2) {
			this.#page.start();
			if (game === MINIWAR) {
				this.#page.showColors(FIXED_COLORS[MINIWAR]);
			}
		}
		return this.#start.data;
	}

	/** Pour la page : les clients le savent une fois le dernier coup vu. */
	get turn() {
		return this.#turn;
	}

	get seeds() {
		return this.#start.seeds;
	}

	send(player, data, isTurnDone) {
		if (this.#seat !== null && player !== this.#turn && !isTurnDone) {
			this.#waiting.push([true, data]);
			this.#relay(['data', data, null]);
			return;
		}
		if (isTurnDone) {
			this.#setTurn(3 - player);
			this.#relay(['set', 'turn', this.#turn]);
		}
		for (const client of this.#seat === null ? [1, 2] : [this.#seat]) {
			this.#deliver(client, client === player, data, isTurnDone);
		}
		this.#relay(['data', data, isTurnDone ? true : null]);
	}

	showColors(player, own, opponent) {
		this.#page.showColors(FIXED_COLORS[this.#game] ?? (player === 1 ? [own, opponent] : [opponent, own]));
	}

	showInfos(player, text) {
		const [game, turn] = [this.#game, this.#turn];
		const shared = this.#seat === null;
		if (shared && ACTIVE_CLIENT_INFOS.includes(game) && player !== turn) {
			return;
		}
		let html = correct(game, String(text ?? ''));
		if (shared) {
			html = html.replace('Tour de votre adversaire : $other', '');
			if (player === 2 && SWAPPED_SCORES.includes(game)) {
				html = html.replace(SCORES, '$1$4$3$2$5');
			}
		}
		if (game === MAGMAX && html !== '' && !html.endsWith('.')) {
			html += '.';
		} else if (game === PATURAGE && !html.includes('.</p>')) {
			html = html.replace('</p>', '.</p>');
		}
		this.#page.showInfos(this.#withNames(html, player).replace(' ,', ','));
	}

	addMessage(player, text) {
		const [game, turn] = [this.#game, this.#turn];
		const shared = this.#seat === null;
		if (shared && (game === CRUMBLE || game === MAGMAX) && player !== turn) {
			return;
		}
		let html = correct(game, String(text));
		if (shared && game === CRUMBLE && html.startsWith('Vous jouez')) {
			html = `$me, ${html.replace('Vous', 'vous')}`;
		}
		this.#page.addMessage(this.#withNames(html, player));
	}

	win(player) {
		this.#page.win(player);
	}

	/** Le jeu de ce joueur est bloqué, peut-être à cause de ce que l'adversaire a envoyé. */
	fail() {
		this.#page.fail?.();
	}

	end() {
		this.#page.showTurn(0);
		this.#page.over();
	}

	#receiveData(sender, data, isTurnDone) {
		const isMine = sender === (this.#seat === SPECTATOR ? WATCHED : this.#seat);
		// Les anciens enregistrements ont false au lieu de null après la fin d'un tour.
		if (sender !== this.#turn && isTurnDone === null) {
			if (this.#seat === SPECTATOR) {
				this.#waiting.push([isMine, data]);
				return;
			}
			this.#relay(['echo']);
		}
		this.#deliver(this.#seat, isMine, data, isTurnDone);
		if (isTurnDone) {
			this.#deliverWaiting(this.#waiting.length);
		}
	}

	#deliverWaiting(count) {
		this.#waiting.splice(0, count).forEach(([isMine, data]) => this.#deliver(this.#seat, isMine, data, null));
	}

	/** @param {unknown[]|null} data null quand il n'y a que la fin d'un tour */
	#deliver(player, isMine, data, isTurnDone) {
		const client = this.#page.client(player);
		if (data !== null) {
			client.receive(isMine, data);
		}
		if (isTurnDone) {
			client.passTurn(this.#turn);
		}
	}

	#setTurn(player) {
		this.#turn = player;
		this.#page.showTurn(player);
	}

	/** Les jeux écrivent « $me » et « $other » à la place des noms. */
	#withNames(html, player) {
		const [first, second] = this.#page.names.map(escapeHtml);
		const [me, other] = player === 1 ? [first, second] : [second, first];
		return html.replace('$me', () => me).replace('$other', () => other);
	}
}

/** @param {unknown[]|null} data */
export function createStart(game, data, random = Math.random) {
	// Magmax a une graine par joueur : elles donnent des noms différents à leurs personnages.
	return { data, seeds: game === MAGMAX ? [data[3], data[3] ^ Math.ceil(random() * 1000)] : null };
}

function correct(game, html) {
	return (CORRECTIONS[game] ?? []).reduce((text, [from, to]) => text.replace(from, to), html);
}

function escapeHtml(text) {
	return text.replace(/[&<>"']/g, character => `&#${character.charCodeAt(0)};`);
}

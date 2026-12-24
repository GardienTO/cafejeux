// Partie entre deux joueurs, chacun sur son ordinateur. Un joueur a une « place » : 1 pour celui qui commence, 2 pour l'autre.
// Le serveur transmet les messages et surveille le temps. Le juge connaît les règles : il vérifie les coups et voit comment finit la
// partie. Quand il ne peut pas la suivre, le serveur compare ce que disent les deux joueurs.
import { shape } from '../core/db.mjs';
import { now } from '../core/clock.mjs';

/** Pour toute la partie, comme sur le site d'origine. */
export const TIME_PER_PLAYER = 300_000;
/** Les navigateurs demandent des nouvelles chaque seconde : un silence plus long veut dire que le joueur est parti. */
const MAX_SILENCE = 45_000;
const MAX_START_DELAY = 60_000;
/** Le dernier coup d'un joueur peut être en route quand le chrono arrive à zéro. */
const TIMEOUT_TOLERANCE = 2_000;
/** Temps laissé à l'adversaire pour voir la fin, même s'il n'en a plus à son chrono. */
const MAX_CONFIRMATION_DELAY = 60_000;
const SEATS = [1, 2];
const NO_CLAIMS = { 1: null, 2: null };

export const opponentOf = seat => seat === 1 ? 2 : 1;

/**
 * Fin d'un duel. `winner` : null pour un match nul ou un duel annulé. `reason` : « finished », les deux joueurs ont atteint la fin ;
 * « left », l'un a abandonné ou ne répond plus ; « timeout » ; « cancelled », la partie n'a jamais commencé ; « disputed », un joueur
 * dit que la partie est finie, ou en panne, et l'adversaire ne l'a pas vu.
 */
const outcome = (reason, winner = null) => ({ reason, winner });

export class Duel {
	constructor(line) {
		const duel = shape(line);
		this.id = duel.id;
		this.gameId = duel.gameId;
		/** « bar » contre n'importe qui, seules parties qui comptent pour les classements ; « friendly » ; « table » entre deux membres. */
		this.kind = duel.kind;
		this.tableId = duel.tableId;
		this.players = { 1: duel.player1Id, 2: duel.player2Id };
		this.options = duel.options === '' ? [] : duel.options.split(',').map(option => option === '1');
		this.createdAt = duel.createdAt;
		/** Joueur dont le chrono tourne, dès que le premier est prêt. */
		this.turn = duel.turn;
		this.turnStartedAt = duel.turnStartedAt;
		/** Temps restant au début du tour. */
		this.time = { 1: duel.time1, 2: duel.time2 };
		this.seenAt = { 1: duel.seen1At, 2: duel.seen2At };
		/** Chaque joueur dit s'il a gagné, null avant la fin. */
		this.claims = { 1: duel.claim1, 2: duel.claim2 };
		/** Sucre payé par chaque joueur, null pour une partie gratuite. */
		this.paid = { 1: duel.paid1, 2: duel.paid2 };
		this.outcome = duel.endReason === null ? null : outcome(duel.endReason, duel.winner);
		this.endedAt = duel.endedAt;
		/** Trop vite finie pour rapporter quelque chose. */
		this.isShort = duel.isShort;
		/** Début tiré par le juge, null quand un joueur le choisit. */
		this.start = duel.startData;
		this.isChecked = duel.isChecked;
		this.result = duel.result;
	}

	get chatRoom() { return `party_${this.id}`; }
	/** Le duel est fini, ou au moins un joueur le dit. */
	get isOver() {
		const claims = this.#credibleClaims();
		return this.outcome !== null || this.result !== null || claims[1] !== null || claims[2] !== null;
	}
	/** Gagnant connu avant que les deux joueurs aient vu la fin. */
	get announcedWinner() {
		if (this.result !== null) return this.result || null;
		const claims = this.#credibleClaims();
		return SEATS.find(seat => claims[seat] === true) ?? null;
	}
	seatOf(playerId) { return SEATS.find(seat => this.players[seat] === playerId) ?? null; }
	timeLeft(seat) {
		const isRunning = seat === this.turn && this.turnStartedAt !== null && this.outcome === null;
		return Math.max(0, this.time[seat] - (isRunning ? now() - this.turnStartedAt : 0));
	}

	/** Temps joué depuis le premier tour, sans l'attente d'un joueur parti. */
	get duration() {
		if (this.turnStartedAt === null) return 0;
		const silences = SEATS.map(seat => now() - (this.seenAt[seat] ?? this.createdAt)).filter(silence => silence > MAX_SILENCE);
		const played = 2 * TIME_PER_PLAYER - this.time[1] - this.time[2] + now() - this.turnStartedAt;
		return Math.max(0, played - Math.max(0, ...silences));
	}

	/** Fin du duel si personne ne fait plus rien, null s'il continue. */
	verdict() {
		if (this.outcome !== null) return this.outcome;
		if (this.claims[1] !== null && this.claims[2] !== null) {
			// Deux joueurs qui disent avoir gagné ne se départagent pas sans le juge.
			return this.#judgedOutcome() ?? outcome('finished', this.claims[1] === this.claims[2] ? null : this.claims[1] ? 1 : 2);
		}
		const claims = this.#credibleClaims();
		const silent = SEATS.find(seat => claims[seat] === null && now() - (this.seenAt[seat] ?? this.createdAt) > MAX_SILENCE);
		if (silent) return this.withdrawal(silent);
		if (this.turnStartedAt === null) return now() - this.createdAt > MAX_START_DELAY ? outcome('cancelled') : null;
		// Sans le juge, un joueur peut annoncer une fausse fin : les chronos tournent encore.
		const tolerance = this.isOver ? MAX_CONFIRMATION_DELAY : TIMEOUT_TOLERANCE;
		return now() - this.turnStartedAt > this.time[this.turn] + tolerance ? this.#timeout() : null;
	}
	#timeout() {
		const claims = this.#credibleClaims(), opponent = opponentOf(this.turn);
		const judged = this.#judgedOutcome();
		if (judged) return judged;
		// Ce joueur est arrivé à la fin, et pas l'adversaire : l'une des deux parties est fausse.
		if (claims[this.turn] === true) return outcome('disputed');
		return claims[this.turn] === false || claims[opponent] === false ? outcome('finished') : outcome('timeout', opponent);
	}
	/** Fin quand le joueur de cette place s'en va. */
	withdrawal(seat) {
		if (this.turnStartedAt === null) return outcome('cancelled');
		const judged = this.#judgedOutcome();
		if (judged) return judged;
		// L'adversaire est arrivé à la fin et n'a pas gagné.
		return this.#credibleClaims()[opponentOf(seat)] === false ? outcome('finished') : outcome('left', opponentOf(seat));
	}
	/**
	 * Fin quand le jeu d'un joueur ne marche plus. L'envoi de l'adversaire peut en être la cause, sauf si le juge l'a permis : ce
	 * joueur abandonne alors comme un autre, sinon plus personne ne perdrait.
	 */
	dispute(seat) { return this.isChecked || this.result !== null ? this.withdrawal(seat) : outcome('disputed'); }

	/** Null avant la fin, ou quand le juge n'a pas suivi. */
	#judgedOutcome() { return this.result === null ? null : outcome('finished', this.result || null); }
	/** Ce que disent les joueurs, sauf si le juge sait que la partie continue. */
	#credibleClaims() { return this.isChecked && this.result === null ? NO_CLAIMS : this.claims; }
}

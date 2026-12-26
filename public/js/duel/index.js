/**
 * <duel-table> : page d'un jeu, où le joueur cherche un adversaire puis joue (templates/game/show.html.twig). Quitter
 * la page abandonne la partie : elle ne peut pas être reprise.
 */
import { loadFiles } from '../play/client/index.js';
import { releaseFullScreen } from './full-screen.js';
import { DuelGame } from './game.js';
import { server } from './server.js';
import { DuelView } from './view.js';

const CONFIRMATION = 'Votre adversaire sera déclaré vainqueur. Êtes-vous sûr de vouloir abandonner la partie ?';
/** Secondes de refus, une partie étant ouverte ailleurs, avant de ne plus chercher. Une partie quittée se ferme avant. */
const MAX_REFUSALS = 3;
/** Secondes sans un clic, contre un robot, avant de ne plus faire attendre personne. */
const MAX_IDLE = 300;
/** Secondes laissées aux joueurs contre un robot pour venir, avant qu'un robot vienne aussi pour celui qui cherche. */
const STANDBY_DELAY = 10;
const ROBOT_CONFIRMATION = 'Êtes-vous sûr de vouloir abandonner la partie contre le robot ?';

/** Quand le site ne répond pas : une partie contre un robot n'en a pas besoin. */
const NO_PRIZE = { caps: 0, limit: 0 };

class DuelTable extends HTMLElement {
	#view = new DuelView(this);
	#ticker = null;
	#searching = false;
	#requesting = false;
	#game = null;
	#duel = null;
	#robotTable = null;
	#robotVictory = null;
	#waited = 0;
	#refusals = 0;
	#clickedAt = 0;
	/** Dernière partie proposée, même après la réponse. */
	#invitation = null;
	#lastFrame = 0;

	/** Partie cherchée ou jouée. Un vrai adversaire prend la place d'un robot. */
	get currentGame() {
		const isBusy = this.#searching && (this.#game === null || this.#game.isRunning);
		return isBusy && this.#robotTable === null ? Number(this.dataset.game) : null;
	}

	/** Contre un robot, le joueur attend encore quelqu'un. */
	get isOnStandby() {
		return this.#robotTable !== null && this.isPlaying && this.#waited - this.#clickedAt < MAX_IDLE;
	}

	/** Quelqu'un veut jouer avec ce joueur, ou plus personne si `id` est null. */
	showInvitation(id) {
		if (id === this.#invitation || (id !== null && !this.isOnStandby)) {
			return;
		}
		this.#invitation = id;
		if (id === null) {
			this.#view.hideInvitation();
		} else {
			this.#view.showInvitation();
		}
	}

	get isUsed() {
		return this.#searching || this.#game !== null;
	}

	get isPlaying() {
		return this.#game?.isRunning === true;
	}

	/** Une autre fenêtre a la main. */
	stopSearch() {
		if (this.#searching && this.#game === null) {
			this.#quit();
			this.#reload();
		}
	}

	connectedCallback() {
		this.addEventListener('click', this);
		this.addEventListener('change', this);
		this.#view.restoreRobotChoice();
		this.#view.restoreSize();
		// Avant les gestionnaires des liens eux-mêmes.
		document.addEventListener('click', this.#confirmNavigation, true);
		window.addEventListener('beforeunload', this.#confirmClosing);
		window.addEventListener('pagehide', this.#quit);
		if (this.dataset.expected) {
			this.#search();
		}
	}

	disconnectedCallback() {
		document.removeEventListener('click', this.#confirmNavigation, true);
		window.removeEventListener('beforeunload', this.#confirmClosing);
		window.removeEventListener('pagehide', this.#quit);
		this.#quit();
		this.#view.close();
		releaseFullScreen();
	}

	handleEvent(event) {
		this.#clickedAt = this.#waited;
		if (event.target.closest('.robotChoice') !== null) {
			this.#view.keepRobotChoice();
			return;
		}
		const button = event.target.closest('[data-action]');
		if (button === null) {
			return;
		}
		event.preventDefault();
		switch (button.dataset.action) {
			case 'search':
				this.#search();
				break;
			case 'cancel':
				this.#reload();
				break;
			case 'abandon':
				if (this.#confirmLeaving()) {
					this.#quit();
					this.#reload();
				}
				break;
			case 'accept':
				this.#accept();
				break;
			case 'decline':
				this.#view.hideInvitation();
				server.declineInvitation();
				break;
			case 'rematch':
				window.js.XmlHttp.act(`defy/rematch/${this.#duel.id}`, button);
				break;
			case 'table':
				window.js.XmlHttp.get(`group/${this.#duel.table}`, button);
				break;
			case 'rules':
				this.#view.toggleRules();
				break;
			case 'wide':
				this.#view.toggleWide();
				break;
			case 'fullScreen':
				this.#view.toggleFullScreen();
				break;
		}
	}

	#search() {
		if (this.#searching) {
			return;
		}
		this.#searching = true;
		this.#view.showSearch();
		this.#ticker = new Worker('js/ticker.js');
		this.#ticker.onmessage = () => {
			this.#waited++;
			this.#game === null ? this.#askForOpponent() : this.#askForNews();
		};
		this.#askForOpponent();
	}

	async #askForOpponent() {
		if (this.#requesting) {
			return;
		}
		this.#requesting = true;
		try {
			const { duel, sugar, hasStandby } = await server.search(this.dataset.game);
			this.#refusals = 0;
			window.js.App.updateMoney(sugar.bought, sugar.free);
			if (duel !== null && this.#searching) {
				this.#play(duel, server);
			} else if (duel !== null) {
				// Le joueur est parti pendant que la réponse arrivait.
				server.leave(duel.id);
			} else {
				const delay = Math.max(Number(this.dataset.robotDelay), hasStandby ? STANDBY_DELAY : 0);
				if (this.#waited >= delay && this.#view.wantsRobot) {
					await this.#playWithRobot();
				}
			}
		} catch (error) {
			if (error.status === 401) {
				window.location.reload();
			} else if (error.status === 402) {
				this.#searching = false;
				this.#stop();
				this.#view.showNoSugar();
			} else if (error.status === 409) {
				this.#view.showSearchProblem('Vous avez déjà une partie en cours dans une autre fenêtre.');
				// Sinon la recherche reprendrait toute seule après cette partie.
				if (++this.#refusals >= MAX_REFUSALS) {
					this.#searching = false;
					this.#stop();
				}
			}
			// Sinon le réseau est coupé : la prochaine demande peut réussir.
		} finally {
			this.#requesting = false;
		}
	}

	async #askForNews() {
		if (!(await this.#game.poll()) && this.#ticker !== null) {
			this.#stop();
			this.#stopWaiting();
			await this.#showPrize();
		}
	}

	async #showPrize() {
		if (this.#robotVictory !== null) {
			const { caps, isShort } = await this.#robotVictory;
			if (caps > 0) {
				this.#view.showPrize(caps);
			} else if (isShort) {
				this.#view.showTooShort();
			}
		}
	}

	async #playWithRobot() {
		const { game, file, options } = this.dataset;
		const { rank, name: level } = this.#view.robotLevel;
		// La plupart des joueurs n'ont jamais besoin des robots : ils ne sont pas dans les scripts de la première page.
		const [files, { RobotTable }, prize] = await Promise.all([
			loadFiles(file),
			import('./robot-table.js'),
			server.startRobot(rank, game).catch(() => NO_PRIZE),
		]);
		if (!this.#searching) {
			return;
		}
		// Le joueur attend toujours : js/live/news.js le dit au site, et montre qui veut jouer avec lui.
		this.#clickedAt = this.#waited;
		this.#robotTable = new RobotTable({
			game: Number(game),
			level: rank,
			// Un robot ne joue que dans une page affichée : un joueur absent est prévenu que c'est son tour.
			seat: document.hidden || Math.random() < 0.5 ? 1 : 2,
			name: this.#view.playerName,
			options: JSON.parse(options),
			files,
			onVictory: () => {
				this.#robotVictory = server.beatRobot().catch(() => NO_PRIZE);
			},
		});
		this.#play(this.#robotTable.duel, this.#robotTable.server, { level, prize });
	}

	async #accept() {
		this.#view.hideInvitation();
		const { started } = await server.acceptInvitation().catch(() => ({ started: false }));
		if (started) {
			this.#reload();
		} else {
			this.#view.showGuestGone();
		}
	}

	#play(duel, link, robot = null) {
		this.#duel = duel;
		this.#game = new DuelGame({ duel, server: link, view: this.#view });
		const { game, file, hint } = this.dataset;
		this.#view.showGame(duel, { game: Number(game), file, hint, robot, bridge: this.#game.bridge });
		this.#lastFrame = performance.now();
		this.#drawFrame(this.#lastFrame);
	}

	#drawFrame = now => {
		if (this.#ticker !== null) {
			// La prochaine image est demandée d'abord : une erreur dans celle-ci ne doit pas arrêter la partie.
			requestAnimationFrame(this.#drawFrame);
			const elapsed = Math.max(0, now - this.#lastFrame);
			this.#lastFrame = now;
			this.#game.tick(elapsed);
			this.#robotTable?.tick(elapsed);
		}
	};

	#quit = () => {
		if (this.#game !== null) {
			this.#game.leave();
			this.#stopWaiting();
		} else if (this.#searching) {
			server.cancelSearch();
		}
		this.#searching = false;
		this.#stop();
	};

	/** Une partie contre un robot est finie : personne ne doit plus arriver. */
	#stopWaiting() {
		if (this.#robotTable !== null) {
			this.#view.hideInvitation();
			server.cancelSearch();
		}
	}

	#stop() {
		this.#ticker?.terminate();
		this.#ticker = null;
	}

	#confirmLeaving() {
		return confirm(this.#robotTable === null ? CONFIRMATION : ROBOT_CONFIRMATION);
	}

	/** Cet élément est remplacé, donc il quitte. */
	#reload() {
		window.js.XmlHttp.get(`game/${this.dataset.game}`, this);
	}

	#confirmNavigation = event => {
		const link = event.target.closest?.('a[onclick]');
		// Le son se change sans quitter la page.
		if (link && link.closest('#siteSound') === null && this.#game?.isRunning && !this.#confirmLeaving()) {
			event.preventDefault();
			event.stopPropagation();
		}
	};

	#confirmClosing = event => {
		if (this.#game?.isRunning) {
			event.preventDefault();
		}
	};
}

customElements.define('duel-table', DuelTable);

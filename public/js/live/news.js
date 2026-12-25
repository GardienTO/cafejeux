/** Demande au site ce qui s'est passé autour du joueur, et le montre : messages, défis, file d'attente, sucres. */
import { escape } from './text.js';

const BAR_MS = 8_000;
/** Secondes entre deux demandes. Pour le site, un joueur est parti après 40 secondes. */
const INTERVAL = { active: 2, idle: 5, hidden: 15 };
/** La page d'un jeu peut ne pas se charger : elle est redemandée après ce temps. */
const RETRY_MS = 10_000;
/** Pour lire qu'un adversaire arrive, avant que sa partie remplace celle du robot. */
const SWITCH_MS = 3_000;

export class News {
	#client;
	#page;
	#chat;
	#server;
	#seconds = 0;
	#requesting = false;
	#mustAskAgain = false;
	#stopped = false;
	#paused = false;
	#lastMessage = null;
	#challengesShown = false;
	#challenges = null;
	#sent = null;
	#areChallengesOld = false;
	#applications = null;
	#unread = null;
	#purse = '';
	#isQueued = false;
	#notice = undefined;
	#openedDuel = { id: null, at: 0 };

	constructor({ client, page, chat, server }) {
		this.#client = client;
		this.#page = page;
		this.#chat = chat;
		this.#server = server;
	}

	tick() {
		this.#seconds++;
		if (this.#seconds >= this.#interval) {
			return this.ask();
		}
		return Promise.resolve();
	}

	async ask() {
		if (this.#requesting || this.#stopped || this.#paused) {
			this.#mustAskAgain = this.#requesting;
			return;
		}
		this.#requesting = true;
		this.#seconds = 0;
		let news;
		try {
			news = await this.#server.news(this.#lastMessage, this.#chat.party, this.#page.waitingGame());
			if (this.#paused) {
				return;
			}
			this.#client.connected(news !== null);
		} catch {
			this.#client.connected(false);
			return;
		} finally {
			this.#requesting = false;
		}
		if (news === null) {
			// Le joueur s'est déconnecté dans un autre onglet.
			this.#stopped = true;
			this.#page.reload();
			return;
		}
		this.#show(news);
		if (this.#mustAskAgain) {
			this.#mustAskAgain = false;
			await this.ask();
		}
	}

	/** Une autre fenêtre a la main : voir windows.js. */
	setPaused(isPaused) {
		this.#paused = isPaused;
		return this.ask();
	}

	setChallengesShown(isShown) {
		this.#areChallengesOld = false;
		this.#challengesShown = isShown;
	}

	leaveQueue() {
		this.#isQueued = false;
		return this.#server.leaveQueue();
	}

	get #interval() {
		const isActive = this.#chat.shown !== null || this.#challengesShown || this.#isQueued;
		if (this.#page.isHidden()) {
			return isActive || this.#page.waitingGame() !== null ? INTERVAL.idle : INTERVAL.hidden;
		}
		return isActive ? INTERVAL.active : INTERVAL.idle;
	}

	#show(news) {
		this.#lastMessage = news.chat.last;
		this.#chat.update(news.tables);
		this.#chat.receive(news.chat.messages, news.chat.old);
		this.#showPurse(news.purse);
		this.#showUnread(news);
		this.#showApplications(news.applications);
		this.#showChallenges(news);
		this.#showQueue(news.queue);
		this.#page.showWaitingPlayers(news.waiting);
		if (news.notice !== this.#notice) {
			this.#notice = news.notice;
			this.#page.showNotice(news.notice);
		}
		this.#openDuel(news.duel);
		const isWaiting = news.queue !== null || news.sent !== null || news.duel !== null || news.challenges.length > 0;
		if (!isWaiting && !this.#page.isLoading()) {
			this.#page.refresh(news.version);
		}
	}

	#showPurse({ free, bought, caps }) {
		const purse = [free, bought, caps].join();
		if (purse !== this.#purse) {
			this.#purse = purse;
			this.#client.updateMoney(bought, free);
			this.#client.updatePrizeToken(caps);
		}
	}

	#showUnread({ unread, from }) {
		if (this.#unread !== null && unread !== this.#unread) {
			this.#client.fill('menu_pvmsg', 'global@msgcount', { _unseen: unread });
			if (unread > this.#unread) {
				this.#client.headBar('global@newmsg', { _f: from === null ? null : escape(from) }, BAR_MS);
				this.#page.playSound('_NewMail');
			}
		}
		this.#unread = unread;
	}

	#showApplications(applications) {
		const known = this.#applications;
		this.#applications = new Set(applications.map(({ table, number }) => `${table}:${number}`));
		// Ceux de la première réponse ne sont pas nouveaux.
		for (const { table, tableName, number, name } of known === null ? [] : applications) {
			if (!known.has(`${table}:${number}`)) {
				const group = { id: table, name: escape(tableName) };
				this.#client.headBar('global@groupjoin', { _uname: escape(name), _group: group }, BAR_MS);
			}
		}
	}

	#showChallenges({ challenges, sent, refusal, duel }) {
		const known = this.#challenges;
		this.#challenges = new Set(challenges.map(({ id }) => id));
		this.#page.showChallengeIcon(challenges.length > 0);
		const arrived = challenges.filter(({ id }) => !known?.has(id));
		for (const { name, icon, game, table } of arrived) {
			this.#client.headBar(
				'defy@new',
				{ _name: escape(name), _gameShort: icon, _game: escape(game), _group: table === null ? null : escape(table) },
				BAR_MS,
			);
			this.#page.playSound('_NewDefy');
		}
		if (refusal !== null) {
			this.#client.headBar('defy@refused', { _name: escape(refusal.name), _reason: escape(refusal.reason) }, BAR_MS);
		}
		const isGone = known !== null && [...known].some(id => !this.#challenges.has(id));
		const isAnswered = this.#sent !== null && sent !== this.#sent;
		this.#sent = sent;
		this.#areChallengesOld ||= known !== null && (arrived.length > 0 || isGone || isAnswered);
		// Ne pas remplacer la page d'une partie qui commence, ni une autre que le joueur ouvre.
		if (this.#areChallengesOld && this.#challengesShown && duel === null && !this.#page.isLoading()) {
			this.#areChallengesOld = false;
			this.#client.load('defy');
		}
	}

	#showQueue(queue) {
		if (queue !== null) {
			this.#page.showQueue();
			this.#client.setQueueInfos({ _pos: queue.position, _max: queue.count });
		} else if (this.#isQueued) {
			this.#page.hideQueue();
		}
		this.#isQueued = queue !== null;
	}

	/** Un adversaire attend le joueur : ouvre la page du jeu, qui démarre d'elle-même. */
	#openDuel(duel) {
		if (duel === null || this.#page.currentGame() === duel.game || this.#page.isLoading()) {
			return;
		}
		if (this.#openedDuel.id === duel.id && Date.now() - this.#openedDuel.at < RETRY_MS) {
			return;
		}
		this.#openedDuel = { id: duel.id, at: Date.now() };
		if (duel.accepted !== null) {
			this.#client.headBar('defy@accepted', { _name: escape(duel.accepted) }, BAR_MS);
		}
		const load = () => this.#client.load(`game/${duel.game}`);
		if (this.#page.announceOpponent()) {
			setTimeout(() => this.#page.isLoading() || load(), SWITCH_MS);
		} else {
			load();
		}
	}
}

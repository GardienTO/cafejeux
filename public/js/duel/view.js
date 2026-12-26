/** Affiche un duel dans la page d'un jeu (templates/game/show.html.twig). Classes et textes sont ceux d'origine. */
import { playSound } from '../sound.js';
import { GamePanel } from './panel.js';
import { keepChoice, keepValue, readChoice, readValue } from './storage.js';

const RESULTS = {
	left: {
		won: name => `${name} a quitté la partie : vous remportez ce match !`,
		lost: () => 'Vous avez abandonné.',
	},
	timeout: {
		won: name => `${name} n'a plus assez de temps : vous remportez ce match !`,
		lost: () => "Vous n'avez plus assez de temps : vous avez perdu !",
	},
	finished: { won: () => 'Vous remportez ce match !', lost: () => 'Vous avez perdu !' },
};

/** Boutons de fin de partie, selon le type de match. */
const OVER = { bar: 'over', friendly: 'over-friendly', table: 'over-table' };

const ROBOT_KEY = 'duel:robot';
const ROBOT_LEVEL_KEY = 'duel:robot-level';
const welcome = level =>
	`Personne ne vient ? Mon robot va jouer avec vous, au niveau ${level}. Cette partie ne coûte pas de sucre`;

export class DuelView extends GamePanel {
	#opponent = '';
	#kind = 'bar';
	/** Ce que le jeu écrit à côté de l'avatar, et ce qu'on dit quand il n'écrit rien. */
	#infos = '';
	#hint = '';
	#isMyTurn = null;
	#room = null;

	isHidden() {
		return document.hidden;
	}

	get playerName() {
		return this.find('.users .field1 .name').textContent;
	}

	get wantsRobot() {
		return this.find('.robotChoice input')?.checked === true;
	}

	/** Rang du niveau choisi, comme dans js/play/robots/, et son nom. */
	get robotLevel() {
		const { value, selectedOptions } = this.find('.robotChoice select');
		return { rank: Number(value), name: selectedOptions[0].textContent };
	}

	restoreRobotChoice() {
		const box = this.find('.robotChoice input');
		if (box !== null) {
			box.checked = readChoice(ROBOT_KEY);
			const levels = this.find('.robotChoice select');
			levels.value = readValue(ROBOT_LEVEL_KEY) ?? levels.value;
		}
	}

	keepRobotChoice() {
		keepChoice(ROBOT_KEY, this.wantsRobot);
		keepValue(ROBOT_LEVEL_KEY, this.find('.robotChoice select').value);
	}

	showSearch() {
		this.fill('#infosContainer', 'search');
		this.fill('#backButton', 'cancel');
	}

	showSearchProblem(text) {
		this.find('#infos .help').textContent = text;
	}

	showNoSugar() {
		this.fill('#infosContainer', 'no-sugar');
		this.fill('#backButton', 'over');
	}

	/**
	 * L'adversaire est null pour un robot. Le second paramètre complète les réglages du client. `robot` a le niveau du
	 * robot, et ce que rapporte une victoire.
	 */
	showGame({ id, seat, kind = 'bar', names, options, opponent }, { game, file, hint = '', bridge, robot }) {
		this.#opponent = names[2 - seat];
		this.#kind = kind;
		this.#hint = hint;

		// Tout de suite, avant l'écran de chargement : le joueur regarde peut-être un autre onglet.
		this.playSound('_PartyStarted');
		this.fill('#infosContainer', 'infos');
		this.fill('#backButton', 'abandon');
		this.find('.robotChoice')?.remove();

		this.fill('#historyContainer', 'history');
		this.find('#rules').append(this.find('.gameHelp'));
		this.showClient({ game, file, bridge, names, options, player: seat });

		if (opponent === null) {
			this.#showRobot(robot);
		} else {
			this.#showOpponent(opponent);
			this.#room = `party_${id}`;
			window.js.App.c._displayChatRoom(this.#room);
		}
	}

	#showOpponent(opponent) {
		this.find('.users .field2 .name').replaceChildren(playerLink(opponent.number, this.#opponent));
		this.find('.users .field2 [data-name=experience]').replaceWith(experienceBar(opponent));
		if (opponent.avatar !== null) {
			this.find('.av2 .avatar').replaceChildren(avatar(opponent.avatar));
		}
		this.#announce(playerLink(opponent.number, this.#opponent), " vient d'arriver.");
	}

	/** Personne ne lirait les messages du joueur. */
	#showRobot({ level, prize: { caps, limit } }) {
		this.find('.users .field2 .name').textContent = this.#opponent;
		this.find('#input').remove();
		const start = welcome(level);
		if (caps > 0) {
			this.#announce(`${start}, et une victoire vous rapporte ${caps} caps.`);
		} else if (limit > 0) {
			this.#announce(`${start}, mais vous avez déjà gagné toutes vos caps du jour contre lui.`);
		} else {
			this.#announce(`${start} et ne compte pas.`);
		}
		this.#announce("Si un joueur arrive, vous pourrez choisir de jouer avec lui.");
	}

	showInvitation() {
		this.playSound('_NewDefy');
		if (this.isHidden()) {
			this.#setTitle('Un adversaire a été trouvé !');
		}
		this.find('#invitation').hidden = false;
	}

	hideInvitation() {
		this.#setTitle(null);
		this.find('#invitation').hidden = true;
	}

	showGuestGone() {
		this.#announce("Trop tard, cet adversaire n'est plus libre. Votre partie contre le robot continue.");
	}

	#announce(...contents) {
		const papa = document.createElement('strong');
		papa.textContent = 'El Papa :';
		this.addLine('chatInfo').append(papa, ' ', ...contents);
	}

	close() {
		if (this.#room !== null) {
			window.js.App.c._hideChatRoom(this.#room);
		}
	}

	toggleRules() {
		const rules = this.find('#rules');
		rules.hidden = !rules.hidden;
		this.find('#history').hidden = !rules.hidden;
		this.find('[data-action=rules]').textContent = rules.hidden ? 'Voir les règles' : 'Retour aux messages';
	}

	showTurn(mine) {
		super.showTurn(mine);
		this.#setTitle(null);
		this.#isMyTurn = mine;
		this.#fillInfos();
	}

	showInfos(html) {
		this.#infos = html;
		this.#fillInfos();
	}

	/** Certains jeux n'écrivent rien : un nouveau joueur ne saurait pas que le jeu l'attend. */
	#fillInfos() {
		if (this.#infos.trim() !== '') {
			super.showInfos(this.#infos);
			return;
		}
		this.find('#infos').replaceChildren(
			...this.#describeTurn().map(line => {
				const paragraph = document.createElement('p');
				paragraph.textContent = line;
				return paragraph;
			}),
		);
	}

	#describeTurn() {
		if (this.#isMyTurn === null) {
			return [];
		}
		return this.#isMyTurn
			? ['À vous de jouer !', this.#hint].filter(line => line !== '')
			: [`C'est au tour de ${this.#opponent}.`];
	}

	alertTurn() {
		this.#setTitle('À vous de jouer !');
		this.playSound('_MyTurn');
	}

	showOver() {
		this.fill('#backButton', OVER[this.#kind]);
	}

	/** Seulement quand les deux joueurs ont fini : avant, l'adversaire est encore occupé. */
	#showRematch() {
		this.fill('#backButton', 'rematch');
		this.find('#backButton .opponent').textContent = this.#opponent;
	}

	/** `won` est null pour un match nul. */
	showResult({ reason, won }) {
		this.#kind === 'friendly' ? this.#showRematch() : this.showOver();
		this.table.classList.toggle('p2offline', reason === 'left' && won === true);
		let text = 'Match nul !';
		if (reason === 'cancelled') {
			text = 'La partie a été annulée.';
		} else if (reason === 'disputed') {
			text = "Les deux jeux ne sont pas d'accord sur la fin de la partie : ce match ne compte pas.";
		} else if (won !== null) {
			text = won ? RESULTS[reason].won(this.#opponent) : RESULTS[reason].lost();
		}
		this.addLine('logMsg chatSystem').textContent = text;
	}

	showTooShort() {
		this.addLine('logMsg chatSystem').textContent = 'Partie trop courte : cette victoire ne rapporte pas de caps.';
	}

	showPrize(caps) {
		this.addLine('logMsg chatSystem').textContent = `Vous gagnez ${caps} caps !`;
	}

	playSound(name) {
		playSound(name);
	}

	#setTitle(title) {
		// Fonction du client d'origine ; null remet le titre du site.
		window.js.App.setTitle(title);
	}
}

/** Comme la macro « avatar » des modèles, tournée vers la gauche. */
function avatar(gfx) {
	const player = document.createElement('stage-player');
	player.setAttribute('animation', 'viewer');
	player.setAttribute('variables', new URLSearchParams({ gfx, avatarurl: 'avatar', dir: 1 }));
	return player;
}

/** Avec l'infobulle du client d'origine ; la page du joueur s'ouvre dans un autre onglet. */
function playerLink(number, name) {
	const link = document.createElement('a');
	link.className = 'user';
	link.id = `u_${crypto.randomUUID()}`;
	link.href = `#user/${number}`;
	link.target = '_blank';
	link.textContent = name;
	link.addEventListener('mouseover', () => window.js.XmlHttp.userTip(link, String(number), ''));
	link.addEventListener('mouseout', () => window.js.XmlHttp.hideUserTip(link));
	return link;
}

/** Comme la macro « experience » des modèles. */
function experienceBar({ level, progress }) {
	const bar = document.createElement('div');
	bar.className = 'xpBar';
	bar.title = `Niveau d'expérience : ${level}`;
	const label = document.createElement('div');
	label.textContent = level;
	const fill = document.createElement('img');
	fill.src = 'img/design/xpBar_fill.gif';
	fill.alt = '';
	fill.style.width = `${Math.round(progress * 100)}px`;
	bar.append(label, fill);
	return bar;
}

/**
 * Donne au client d'origine la connexion qu'il attend dans js.App.c, autrefois un fichier Flash qui parlait au serveur
 * de jeu. Les méthodes sont celles que legacy-client.js appelle ; celles qui affichent viennent encore de js.Client.
 */
const nothing = () => {};

export function createClient(js) {
	const client = Object.create(js.Client.prototype);
	let state = null;

	return Object.assign(client, {
		headBarQueue: [],
		headBarLast: 0,
		headBarLocked: false,

		connected(isConnected) {
			if (state !== isConnected) {
				state = isConnected;
				this.fill('cnxIcon', isConnected ? 'global@connected' : 'global@closed', {});
			}
		},
		connecting() {
			this.fill('cnxIcon', 'global@connecting', {});
		},
	});
}

export function connect(client, { chat, news, page, windows }) {
	Object.assign(client, {
		_displayChatRoom: room => {
			chat.show(room);
			news.ask();
		},
		_hideChatRoom: room => chat.hide(room),
		_sendChatMessage: (room, text) => chat.say(room, text).then(() => news.ask(), nothing),
		/** Sert à templates/chat/input.html.twig, quelle que soit la salle. */
		_shownRoom: () => chat.shown,
		_smileyTip: (link, input) => page.showSmileys(link, input, chat.shown),
		_setChatColor: (room, ink) => chat.setInk(room, ink),
		_getChatColor: room => chat.ink(room),
		_initChatColors: nothing,
		_chatUsers: (room, onlyStrangers = false) => (onlyStrangers ? [] : chat.users(room)),
		_updateWatchChat: (room, isWatched) => chat.watch(room, isWatched),
		_userHighlight: (room, number) => chat.highlight(room, number, true),
		_userUnHighlight: (room, number) => chat.highlight(room, number, false),

		_setBlacklist: numbers => chat.block(numbers),
		_addInBlacklist: number => chat.addBlocked(number),
		_removeFromBlacklist: number => chat.removeBlocked(number),

		_defyDisplayed: isShown => {
			news.setChallengesShown(isShown);
			news.ask();
		},
		_joinQueue: () => news.ask(),
		_leaveQueue: () => news.leaveQueue(),

		// Les jeux sont dans js/duel/, et les sons dans js/sound.js.
		_hasParty: () => false,
		_resumeParty: nothing,
		_hideGame: nothing,
		_cancelParty: nothing,
		_disconnect: nothing,
		_autoReconnect: () => windows?.takeOver(),
	});
}

// Adresses du site. Un lien (GET) ne change jamais rien : n'importe quel site pourrait l'ouvrir.
import express from 'express';
import * as dashboard from './controllers/admin/dashboard.mjs';
import * as adminDoubles from './controllers/admin/doubles.mjs';
import * as adminDuels from './controllers/admin/duels.mjs';
import * as gifts from './controllers/admin/gifts.mjs';
import * as moderation from './controllers/admin/moderation.mjs';
import * as adminNews from './controllers/admin/news.mjs';
import * as adminPlayers from './controllers/admin/players.mjs';
import * as settings from './controllers/admin/settings.mjs';
import * as adminShop from './controllers/admin/shop.mjs';
import * as adminTables from './controllers/admin/tables.mjs';
import * as challenges from './controllers/challenges.mjs';
import * as chat from './controllers/chat.mjs';
import * as contacts from './controllers/contacts.mjs';
import * as duels from './controllers/duels.mjs';
import * as etwin from './controllers/etwin.mjs';
import * as forums from './controllers/forums.mjs';
import * as games from './controllers/games.mjs';
import * as home from './controllers/home.mjs';
import * as live from './controllers/live.mjs';
import * as members from './controllers/members.mjs';
import * as messages from './controllers/messages.mjs';
import * as player from './controllers/player.mjs';
import * as profile from './controllers/profile.mjs';
import * as rooms from './controllers/rooms.mjs';
import * as shop from './controllers/shop.mjs';
import * as tables from './controllers/tables.mjs';
import { limit, requireAdministrator, requireModerator, requirePlayer, requireSetup, requireVoice, sameOrigin } from './guards.mjs';

/** Une adresse avec une autre valeur n'existe pas. */
const PARAMETERS = { duel: /^[0-9a-f]{32}$/, position: /^\d{1,4}$/ };
const NUMBERS = ['id', 'number', 'game', 'forum'];

/** Routes qui passent d'abord par ces gardes. */
const guarded = (router, ...guards) => ({
	get: (path, action, ...more) => router.get(path, ...guards, ...more, (req, res) => action(req, res)),
	post: (path, action, ...more) => router.post(path, ...guards, ...more, (req, res) => action(req, res)),
	/** Montre le formulaire (GET), puis le reçoit (POST). */
	form(path, show, save, ...more) {
		this.get(path, show, ...more);
		this.post(path, save, ...more);
	},
});

export function createRouter() {
	const router = express.Router({ caseSensitive: true });
	for (const name of NUMBERS) {
		router.param(name, (req, res, next, value) => {
			if (!/^\d{1,9}$/.test(value)) return next('route');
			req.params[name] = Number(value);
			next();
		});
	}
	for (const [name, format] of Object.entries(PARAMETERS)) {
		router.param(name, (req, res, next, value) => next(format.test(value) ? undefined : 'route'));
	}

	// Pages entières
	const page = guarded(router);
	page.get('/', home.index);
	page.get('/local/:id', games.local);
	page.get('/oauth/callback', etwin.callback);

	// Pour tous
	const open = guarded(router, sameOrigin);
	open.post('/oauth/start', etwin.start);
	open.post('/oauth/leave', etwin.leave);
	open.get('/head', home.head);
	open.get('/static/present', home.presentation('present'));
	open.get('/static/present2', home.presentation('present2'));
	open.get('/help', home.help);
	open.get('/help/:section', home.helpSection);
	open.get('/help/game/:game', home.helpSection);
	open.get('/news', home.news);

	// Pour les joueurs, même sans la boisson du jour : le lendemain ne doit pas arrêter une partie en cours.
	const connected = guarded(router, sameOrigin, requirePlayer);
	connected.form('/user/avatar', player.avatar, player.changeAvatar);
	connected.form('/user/drink', player.drink, player.takeDrink);
	connected.post('/user/sound', player.changeSound);
	connected.post('/user/logout', etwin.signOut);
	connected.get('/live', live.show);
	connected.get('/smileyTip', chat.smileys);
	connected.post('/duel/search/cancel', duels.cancel);
	connected.post('/duel/invitation/accept', duels.accept);
	connected.post('/duel/invitation/decline', duels.decline);
	connected.post('/robot/start', games.startRobot);
	connected.post('/robot/win', games.winRobot);
	connected.get('/duel/:duel', duels.show);
	connected.post('/duel/:duel/messages/:position', duels.send);
	for (const result of ['won', 'not-won', 'broken']) connected.post(`/duel/:duel/claim/${result}`, duels.claim(result));
	connected.post('/duel/:duel/leave', duels.leave);
	connected.post('/duel/:duel/say', chat.sayInGame, requireVoice, limit('chat'));

	// Pour les joueurs prêts à jouer
	const ready = guarded(router, sameOrigin, requirePlayer, requireSetup);
	ready.get('/game', games.list);
	ready.get('/game/rankings', games.rankings);
	ready.get('/game/observe', games.observe);
	ready.form('/game/queue', games.queue, games.changeQueue);
	ready.get('/game/:id', games.show);
	ready.get('/game/:id/ranking', games.ranking);
	ready.post('/duel/search/:game', duels.search);
	ready.get('/party/history', profile.history);
	ready.get('/party/historyCsv', profile.historyCsv);
	ready.get('/party/:duel/watch', duels.watch);
	ready.get('/party/:duel/messages', duels.recording);

	ready.get('/bank', shop.bank);
	ready.post('/bank/take', shop.takeDailyRound);
	ready.get('/shop', shop.home);
	ready.get('/shop/type/:type', shop.shelf);
	ready.get('/shop/:id', shop.item);
	ready.post('/shop/:id/buy', shop.buy);

	ready.form('/user/options', player.options, player.changeOptions);
	ready.form('/user/modifInfos', player.profileForm, player.changeProfile, requireVoice);
	ready.post('/user/changeFriendlyObservable', player.changeFriendlyObservable);
	for (const name of ['sponsor', 'sponsorList', 'sponsorWeb']) ready.get(`/user/${name}`, player.sponsor(name));
	ready.post('/user/tkFurniture', profile.takeFurniture);
	ready.get('/user/tipContact', contacts.tip);
	ready.form('/user/search', contacts.searchForm, contacts.search);
	ready.get('/user/:number', profile.show);
	ready.get('/user/:number/tip', profile.tip);
	ready.get('/user/:number/defy', challenges.form);
	ready.get('/user/:number/barHistory', profile.barHistory);
	ready.get('/user/:number/furnitures', profile.furniture);
	ready.form('/user/:number/giveMoney', profile.gift, profile.giveSugar, limit('gifts'));
	ready.post('/user/:number/addContact', contacts.change('friend', true));
	ready.post('/user/:number/remContact', contacts.change('friend', false));
	ready.post('/user/:number/addBlackContact', contacts.change('blocked', true));
	ready.post('/user/:number/remBlackContact', contacts.change('blocked', false));

	ready.get('/pvmsg', messages.index);
	ready.get('/pvmsg/list', messages.list);
	ready.get('/pvmsg/new', messages.compose);
	ready.post('/pvmsg/send', messages.send, requireVoice, limit('letters'));
	ready.form('/pvmsg/prefs', messages.preferences, messages.savePreferences);
	ready.post('/pvmsg/mDelete', messages.removeAll);
	ready.get('/pvmsg/:id', messages.show);
	ready.post('/pvmsg/:id/delete', messages.remove);
	ready.post('/pvmsg/:id/report', messages.report, limit('reports'));

	ready.get('/forum', forums.index);
	ready.post('/forum/readAll', forums.readAll);
	ready.get('/forum/bookmarks', forums.bookmarks);
	ready.form('/forum/search', forums.search, forums.search);
	ready.get('/forum/:forum', forums.list);
	ready.form('/forum/:forum/post', forums.create, forums.create, requireVoice, limit('posts'));
	ready.get('/forum/thread/:id', forums.show);
	ready.form('/forum/thread/:id/reply', forums.reply, forums.reply, requireVoice, limit('posts'));
	ready.post('/forum/thread/:id/bookmark', forums.bookmark(true));
	ready.post('/forum/thread/:id/unbookmark', forums.bookmark(false));
	for (const action of ['pin', 'unpin', 'lock', 'unlock']) ready.post(`/forum/thread/:id/${action}`, forums.moderate(action));
	ready.post('/forum/post/:id/delete', forums.removePost);
	ready.post('/forum/post/:id/report', forums.reportPost, limit('reports'));

	ready.get('/group', tables.adverts);
	ready.get('/group/my', tables.mine);
	ready.get('/group/list', tables.list);
	ready.post('/group/search', tables.search);
	ready.form('/group/create', tables.createForm, tables.create, requireVoice);
	ready.get('/group/:id', tables.show);
	ready.get('/group/:id/description', tables.description);
	ready.post('/group/:id/editDescription', tables.saveDescription, requireVoice);
	ready.form('/group/:id/delete', tables.deleteForm, tables.remove);
	ready.post('/group/:id/part', tables.part);
	ready.get('/group/:id/ranking', tables.ranking);
	ready.get('/group/:id/partyHistory', tables.history);
	ready.form('/group/:id/changeGame', tables.gamesForm, tables.changeGames);
	ready.get('/group/:id/members', members.list);
	ready.post('/group/:id/auth', members.changeRight);
	ready.post('/group/:id/kick', members.kick);
	ready.form('/group/:id/join', members.joinForm, members.join, limit('applications'));
	ready.get('/group/:id/recruit', members.recruit);
	ready.post('/group/:id/autoAccept', members.changeAutoAccept);
	ready.post('/group/:id/accept', members.accept);
	ready.post('/group/:id/refuse', members.refuse);
	ready.post('/group/:id/invite', members.invite, limit('invitations'));
	ready.form('/group/:id/ad', members.advertForm, members.postAdvert, requireVoice);
	ready.get('/group/:id/chat', rooms.chat);
	ready.post('/group/:id/say', chat.sayAtTable, requireVoice, limit('chat'));
	ready.post('/group/:id/seat', rooms.sit);
	ready.post('/group/:id/watchChat', rooms.watch);
	ready.form('/group/:id/editRoom', rooms.editor, rooms.save);
	ready.get('/group/:id/forum', rooms.forum);
	ready.post('/group/:id/post', rooms.post, requireVoice, limit('posts'));
	ready.post('/group/:id/deletePost', rooms.removePost);

	ready.get('/defy', challenges.list);
	ready.get('/defy/choosePlayer', challenges.friends);
	ready.form('/defy/new', challenges.form, challenges.send);
	ready.post('/defy/cancel', challenges.cancel);
	ready.post('/defy/rematch/:duel', challenges.rematch);
	ready.post('/defy/:id/accept', challenges.accept);
	ready.post('/defy/:id/refuse', challenges.refuse);

	const moderator = guarded(router, sameOrigin, requirePlayer, requireSetup, requireModerator);
	moderator.get('/admin', dashboard.show);
	moderator.get('/admin/moderation', moderation.show);
	moderator.post('/admin/moderation/report/:id/close', moderation.closeReport);
	moderator.post('/admin/moderation/post/:id/delete', moderation.removePost);
	moderator.post('/admin/moderation/mute/:number', moderation.mute);

	const administrator = guarded(router, sameOrigin, requirePlayer, requireSetup, requireAdministrator);
	administrator.get('/admin/log', dashboard.log);
	administrator.post('/admin/moderation/chat/:id/delete', moderation.removeChatMessage);
	administrator.form('/admin/players', adminPlayers.list, adminPlayers.list);
	administrator.get('/admin/players/:number', adminPlayers.show);
	administrator.post('/admin/players/:number/purse', adminPlayers.changePurse);
	administrator.post('/admin/players/:number/round', adminPlayers.renewRound);
	administrator.post('/admin/players/:number/item', adminPlayers.giveItem);
	administrator.post('/admin/players/:number/item/:id/remove', adminPlayers.removeItem);
	administrator.post('/admin/players/:number/furniture/:id/remove', adminPlayers.removeFurniture);
	administrator.post('/admin/players/:number/score', adminPlayers.saveScore);
	administrator.post('/admin/players/:number/ban', adminPlayers.ban);
	administrator.post('/admin/players/:number/unban', adminPlayers.unban);
	administrator.post('/admin/players/:number/mute', adminPlayers.mute);
	administrator.post('/admin/players/:number/moderator', adminPlayers.changeModerator);
	administrator.post('/admin/players/:number/letter', adminPlayers.write);
	administrator.post('/admin/players/:number/note', adminPlayers.saveNote);
	administrator.post('/admin/players/:number/city', adminPlayers.clearCity);
	administrator.post('/admin/players/:number/delete', adminPlayers.remove);
	administrator.form('/admin/gifts', gifts.show, gifts.give);
	administrator.post('/admin/letters', gifts.write);
	administrator.get('/admin/doubles', adminDoubles.show);
	administrator.get('/admin/duels', adminDuels.show);
	administrator.post('/admin/duels/:duel/cancel', adminDuels.cancel);
	administrator.form('/admin/tables', adminTables.list, adminTables.list);
	administrator.form('/admin/tables/:id', adminTables.show, adminTables.save);
	administrator.post('/admin/tables/:id/delete', adminTables.remove);
	administrator.form('/admin/news', adminNews.show, adminNews.add);
	administrator.form('/admin/news/:id', adminNews.edit, adminNews.save);
	administrator.post('/admin/news/:id/delete', adminNews.remove);
	administrator.get('/admin/shop', adminShop.show);
	administrator.post('/admin/shop/:type', adminShop.save);
	administrator.get('/admin/settings', settings.show);
	administrator.post('/admin/settings/notice', settings.saveNotice);
	administrator.post('/admin/settings/closure', settings.saveClosure);
	administrator.post('/admin/settings/amounts', settings.saveAmounts);
	administrator.post('/admin/settings/games', settings.saveGames);
	return router;
}

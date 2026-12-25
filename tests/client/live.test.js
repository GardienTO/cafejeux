import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import { Chat } from '../../public/js/live/chat.js';
import { News } from '../../public/js/live/news.js';
import { RoomFile } from '../../public/js/live/room-file.js';
import { escape } from '../../public/js/live/text.js';

const ME = 1;
const alice = { number: ME, name: 'Alice', gfx: '0', drink: 1, seat: null };
const bob = { number: 2, name: '<Bob>', gfx: '0', drink: null, seat: null };
const table = (users, values = {}) => ({ id: 7, name: 'Table', watched: true, users, ...values });
const message = (values = {}) => ({
	id: 1,
	room: 'group_7',
	number: 2,
	name: '<Bob>',
	kind: 'msg',
	html: 'Salut',
	ink: 0,
	at: 0,
	...values,
});
const nothing = {
	version: 'v1',
	purse: { free: 1, bought: 2, caps: 3 },
	unread: 0,
	from: null,
	tables: [],
	chat: { last: 0, old: false, messages: [] },
	applications: [],
	challenges: [],
	sent: null,
	refusal: null,
	queue: null,
	waiting: [],
	notice: null,
	duel: null,
};

function recorder(events, names, results = {}) {
	return Object.fromEntries(
		names.map(name => [
			name,
			(...values) => {
				events.push([name, ...values]);
				return results[name];
			},
		]),
	);
}

let events, lines, client, page, chat, news, answers, asked;

beforeEach(() => {
	events = [];
	lines = [];
	answers = [];
	asked = [];
	client = {
		...recorder(events, ['headBar', 'fill', 'load', 'connected', 'updateMoney', 'updatePrizeToken', 'setQueueInfos']),
		applyTpl: (macro, values) => `${macro}${JSON.stringify(values)}`,
	};
	page = {
		...recorder(events, [
			'showChallengeIcon',
			'playSound',
			'showQueue',
			'hideQueue',
			'reload',
			'showNotice',
			'showWaitingPlayers',
			'showFragment',
			'refresh',
		]),
		showInk() {},
		forgetSmileys() {},
		addLine: (html, isOld) => lines.push([html.split('{')[0], isOld]),
		isHidden: () => false,
		isLoading: () => false,
		currentGame: () => null,
		waitingGame: () => null,
		announceOpponent: () => false,
	};
	const file = recorder(events, ['showUsers', 'join', 'leave', 'move', 'speak', 'highlight', 'close']);
	chat = new Chat({ client, page, file, server: recorder(events, ['say']), me: ME });
	news = new News({
		client,
		page,
		chat,
		server: {
			news: async (...values) => {
				asked.push(values);
				const answer = answers.length > 0 ? answers.shift() : nothing;
				if (answer instanceof Error) {
					throw answer;
				}
				return answer;
			},
			leaveQueue() {},
		},
	});
});

const named = name => events.filter(([event]) => event === name);
const bars = () => named('headBar').map(([, macro]) => macro);
const receive = async values => {
	answers.push(values === null ? null : { ...nothing, ...values });
	await news.ask();
};

test('les noms sont rendus sûrs', () => {
	assert.equal(escape(`<b a="'&">`), '&#60;b a=&#34;&#39;&#38;&#34;&#62;');
	chat.update([table([alice, bob])]);
	assert.deepEqual(
		chat.users('group_7').map(({ _u: { _name } }) => _name),
		['Alice', '&#60;Bob&#62;'],
	);
});

test('les joueurs arrivent, bougent et partent', () => {
	chat.show('group_7');
	chat.update([table([alice])]);
	assert.deepEqual(lines.shift(), ['chat@userlist', undefined]);
	chat.update([table([alice, bob])]);
	chat.update([table([alice, { ...bob, seat: '3,4' }])]);
	chat.update([table([alice])]);
	assert.deepEqual(
		lines.map(([macro]) => macro),
		['chat@join', 'chat@leave'],
	);
	assert.deepEqual(
		events.map(([name]) => name),
		['showUsers', 'join', 'move', 'leave'],
	);
	assert.deepEqual(named('move'), [['move', 2, '3,4']]);
});

test('des déplacements rapides partent un par un, et seul le dernier compte', async () => {
	const sent = [];
	const answersToGive = [];
	const server = {
		move: (room, seat) =>
			new Promise((resolve, reject) => {
				sent.push([room, seat]);
				answersToGive.push({ resolve, reject });
			}),
	};
	const mover = new Chat({ client, page, file: {}, server, me: ME });
	const moves = ['1,1', '2,2', '3,3'].map(seat => mover.move('group_7', seat));
	assert.deepEqual(sent, [['group_7', '1,1']]);
	answersToGive[0].reject(new Error('offline'));
	await Promise.all(moves.slice(1));
	await new Promise(resolve => setTimeout(resolve, 0));
	assert.deepEqual(sent.slice(1), [['group_7', '3,3']]);
	answersToGive[1].resolve();
	await Promise.all(moves);
	const next = mover.move('group_7', '4,4');
	answersToGive[2].resolve();
	await next;
	assert.deepEqual(sent.slice(2), [['group_7', '4,4']]);
});

test("les messages ne s'affichent que dans leur salle, et sont gardés", () => {
	chat.update([table([alice, bob])]);
	chat.receive([message()], false);
	assert.deepEqual(lines, []);
	assert.deepEqual(bars(), ['chat@msg.bar'], 'le joueur regarde une autre page');

	chat.show('group_7');
	assert.deepEqual(lines[0], ['chat@msg', true]);
	chat.receive([message({ id: 2 }), message({ id: 3, kind: 'Lol', html: '' })], false);
	assert.deepEqual(
		lines.slice(2).map(([macro]) => macro),
		['chat@msg', 'chat@cmd_Lol'],
	);
	assert.equal(named('speak').length, 2);
	assert.equal(bars().length, 1);
});

test('certains messages ne dérangent pas le joueur', () => {
	chat.update([table([alice, bob], { watched: false })]);
	chat.receive([message()], false);
	chat.watch('group_7', true);
	chat.receive([message({ number: ME }), message({ kind: 'Lol', html: '' })], false);
	chat.receive([message()], true);
	chat.block([2]);
	chat.receive([message()], false);
	assert.deepEqual(bars(), []);
});

test("un son dit que quelqu'un a écrit", async () => {
	const sounds = () =>
		named('playSound')
			.splice(0)
			.map(([, name]) => name);
	chat.update([table([alice, bob])]);
	chat.receive([message()], true);
	chat.receive([message({ number: ME })], false);
	assert.deepEqual(sounds(), [], 'anciens messages, et ceux du joueur');
	chat.receive([message()], false);
	assert.deepEqual(sounds(), ['_NewMail'], 'le joueur regarde une autre page');

	chat.watch('group_7', false);
	chat.receive([message()], false);
	assert.equal(sounds().length, 1, 'le joueur ne suit pas cette table');
	chat.show('group_7');
	chat.receive([message()], false);
	assert.equal(sounds().length, 2, "le chat est à l'écran");
	chat.block([2]);
	chat.receive([message()], false);
	assert.equal(sounds().length, 2);

	await receive({ unread: 1, from: 'Bob' });
	assert.equal(sounds().length, 2, 'cette lettre était déjà là');
	await receive({ unread: 2, from: 'Bob' });
	assert.equal(sounds().length, 3);
	await receive({ unread: 0 });
	assert.equal(sounds().length, 3);
});

test('chaque salle a son encre', () => {
	chat.setInk('group_7', 4);
	chat.say('group_7', 'Salut');
	chat.say('group_8', 'Salut');
	assert.deepEqual(named('say'), [
		['say', 'group_7', 'Salut', 4],
		['say', 'group_8', 'Salut', 0],
	]);
});

test('un joueur réduit au silence sait pourquoi son message ne part pas', async () => {
	await chat.say('group_7', 'Salut');
	assert.deepEqual(named('showFragment'), []);
	chat = new Chat({ client, page, server: { say: async () => '<alert>Non</alert>' }, me: ME });
	await chat.say('group_7', 'Salut');
	assert.deepEqual(named('showFragment'), [['showFragment', '<alert>Non</alert>']]);
});

test("l'annonce n'est remontrée que si elle change", async () => {
	for (const notice of [null, null, '<p>Tournoi</p>', '<p>Tournoi</p>', null]) {
		await receive({ notice });
	}
	assert.deepEqual(named('showNotice'), [
		['showNotice', null],
		['showNotice', '<p>Tournoi</p>'],
		['showNotice', null],
	]);
});

test('seuls les nouveaux messages sont demandés', async () => {
	await receive({ chat: { last: 12, old: true, messages: [] } });
	chat.show('party_ab');
	await receive({});
	assert.deepEqual(asked, [
		[null, null, null],
		[12, 'ab', null],
	]);
});

test("ce qui était là avant l'ouverture de la page n'est pas nouveau", async () => {
	const application = { table: 7, tableName: 'Table', number: 2, name: 'Bob' };
	await receive({ unread: 2, from: 'Bob', applications: [application] });
	assert.deepEqual(bars(), []);
	await receive({ unread: 3, from: 'Bob', applications: [application, { ...application, number: 3 }] });
	assert.deepEqual(bars(), ['global@newmsg', 'global@groupjoin']);
	await receive({ unread: 0, applications: [application] });
	assert.equal(bars().length, 2);
	assert.deepEqual(named('fill').at(-1), ['fill', 'menu_pvmsg', 'global@msgcount', { _unseen: 0 }]);
});

test('la page des défis est à jour', async () => {
	const challenge = { id: 5, name: 'Bob', game: 'Marbils', icon: 'marbils', table: null };
	await receive({ sent: 4 });
	news.setChallengesShown(true);
	await receive({ sent: 4 });
	assert.equal(named('load').length, 0);
	await receive({ sent: null, refusal: { name: 'Bob', reason: '' } });
	await receive({ challenges: [challenge] });
	await receive({ challenges: [challenge] });
	await receive({});
	assert.equal(named('load').length, 3, 'un refus, un défi, puis sa fin');
	assert.deepEqual(bars(), ['defy@refused', 'defy@new']);
});

test("la page des défis ne remplace jamais celle d'une partie", async () => {
	await receive({ sent: 4 });
	news.setChallengesShown(true);
	await receive({ duel: { id: 'ab', game: 5, accepted: 'Bob' } });
	assert.deepEqual(named('load'), [['load', 'game/5']]);

	page.isLoading = () => true;
	await receive({});
	assert.equal(named('load').length, 1, 'le joueur ouvre une autre page');
	page.isLoading = () => false;
	await receive({});
	assert.deepEqual(named('load').at(-1), ['load', 'defy']);
});

test("la page d'une partie est ouverte une fois", async () => {
	const duel = { id: 'ab', game: 5, accepted: 'Bob' };
	await receive({ duel });
	await receive({ duel });
	assert.deepEqual(named('load'), [['load', 'game/5']]);
	assert.deepEqual(bars(), ['defy@accepted']);
});

test("la page d'une partie déjà à l'écran reste", async () => {
	page.currentGame = () => 5;
	await receive({ duel: { id: 'ab', game: 5, accepted: null } });
	assert.deepEqual(named('load'), []);
});

test("la place dans la file d'attente disparaît avec elle", async () => {
	await receive({ queue: { position: 2, count: 3 } });
	assert.deepEqual(named('setQueueInfos'), [['setQueueInfos', { _pos: 2, _max: 3 }]]);
	await receive({});
	await receive({});
	assert.equal(named('hideQueue').length, 1);
});

test("les demandes sont plus fréquentes quand quelqu'un peut répondre", async () => {
	const count = async seconds => {
		const before = asked.length;
		for (let i = 0; i < seconds; i++) {
			await news.tick();
		}
		return asked.length - before;
	};
	assert.equal(await count(30), 6);
	chat.show('group_7');
	assert.equal(await count(30), 15);
	chat.hide('group_7');
	page.isHidden = () => true;
	assert.equal(await count(30), 2, 'une page cachée doit encore dire que le joueur est là');
});

test('la page ne se recharge que si rien ne va commencer', async () => {
	await receive({ queue: { position: 1, count: 2 } });
	await receive({ sent: 3 });
	await receive({ challenges: [{ id: 4, name: 'Bob', icon: 'expanz', game: 'Expanz', table: null }] });
	await receive({ duel: { id: 'ab', game: 5, accepted: null } });
	assert.deepEqual(named('refresh'), []);
	await receive({ version: 'v2' });
	assert.deepEqual(named('refresh'), [['refresh', 'v2']]);
	page.isLoading = () => true;
	await receive({ version: 'v2' });
	assert.equal(named('refresh').length, 1);
});

test('une panne est passagère, une session fermée non', async () => {
	answers.push(new Error('Network'));
	await news.ask();
	await receive({});
	assert.deepEqual(
		named('connected').map(([, isConnected]) => isConnected),
		[false, true],
	);
	await receive(null);
	await news.ask();
	assert.equal(asked.length, 3);
	assert.equal(named('reload').length, 1);
});

test("le fichier de la salle n'est appelé qu'une fois prêt", async () => {
	const calls = [];
	const remoting = { FlashJsConnection: { flashCall: () => 'original' } };
	const file = new RoomFile({
		haxe: { remoting, Serializer: { run: value => value }, Unserializer: { run: value => value } },
		types: { _ChatMessage: { _Command: command => command }, _ChatCommand: { _Lol: 'lol' } },
		find: () => ({ call: (...values) => calls.push(values) }),
	});
	const moves = [];
	const pages = [];
	const isReady = new Promise(resolve => {
		file.install({
			onReady: resolve,
			onMove: (...values) => moves.push(values),
			onLoad: url => pages.push(url),
		});
	});
	const { flashCall } = remoting.FlashJsConnection;
	assert.equal(flashCall('client', 'cnx', 'inst', ''), 'original');
	file.leave(2);
	assert.equal(flashCall('rooms', '_cj_chat_group_7', 'api.}tepB', []), 'n');
	assert.equal(await isReady, 'group_7');
	flashCall('rooms', '_cj_chat_group_7', 'api.;P4,A(', ['3,4']);
	assert.deepEqual(moves, [['group_7', '3,4']]);
	flashCall('rooms', '_cj_chat_group_7', 'api.{}B5', ['user/3/defy?group=7']);
	assert.deepEqual(pages, ['user/3/defy?group=7']);

	file.speak(message({ kind: 'Lol' }));
	file.close();
	file.leave(2);
	assert.deepEqual(calls, [['flashJsRemotingCall', '_cj_chat_group_7', 'api.+oD9l', [2, 'lol']]]);
});

test("les jeux où quelqu'un attend sont signalés, puis oubliés", async () => {
	await receive({ waiting: [1, 5] });
	await receive({});
	assert.deepEqual(named('showWaitingPlayers'), [
		['showWaitingPlayers', [1, 5]],
		['showWaitingPlayers', []],
	]);
});

test('contre un robot, le joueur attend toujours, puis il est prévenu avant de changer de partie', async context => {
	context.mock.timers.enable({ apis: ['setTimeout'] });
	page.waitingGame = () => 5;
	page.announceOpponent = () => true;
	await receive({ duel: { id: 'ab', game: 5, accepted: null } });
	assert.equal(asked.at(-1)[2], 5);
	assert.deepEqual(named('load'), []);
	context.mock.timers.tick(3000);
	assert.deepEqual(named('load'), [['load', 'game/5']]);
});

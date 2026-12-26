import assert from 'node:assert/strict';
import { afterEach, beforeEach, mock, test } from 'node:test';
import { Robot } from '../../public/js/play/robots/index.js';
import { settle } from '../support/duel.js';
import { createRandom } from '../support/match.js';
import { animations } from '../support/stage.js';

/** Le minimum d'une page pour chercher un adversaire. Chaque sélecteur trouve toujours la même partie. */
class FakePart extends EventTarget {
	#parts = new Map();
	dataset = {};
	style = {};
	textContent = '';
	checked = false;
	/** Du choix du niveau. */
	value = '1';
	isRemoved = false;
	classes = new Set();
	classList = {
		contains: name => this.classes.has(name),
		toggle: (name, isOn = !this.classes.has(name)) => {
			this.classes[isOn ? 'add' : 'delete'](name);
			return isOn;
		},
	};
	lines = [];

	get selectedOptions() {
		return [{ textContent: ['facile', 'moyen', 'difficile'][this.value] }];
	}

	querySelector(selector) {
		if (!this.#parts.has(selector)) {
			this.#parts.set(selector, new FakePart());
		}
		const part = this.#parts.get(selector);
		return part.isRemoved ? null : part;
	}

	remove() {
		this.isRemoved = true;
	}

	closest() {
		return null;
	}

	append(...contents) {
		page.texts.push(...contents.filter(content => typeof content === 'string'));
	}

	replaceChildren(...parts) {
		this.lines = parts.map(part => part?.textContent);
	}

	replaceWith() {}

	focus() {}

	scrollIntoView() {
		page.scrolls++;
	}
}

class FakeGame extends FakePart {
	isStarted = false;
	received = [];
	passTurn() {}
	stop() {}

	tick() {
		const { bridge, game, player } = this.settings;
		if (!this.isStarted && bridge.isReady(player)) {
			this.isStarted = true;
			bridge.start(game, player, null);
		}
	}

	receive(isMine, data) {
		this.received.push([isMine, data]);
	}
}

const EXPANZ = 1;
const OPPONENT = { number: 7, avatar: null, level: 1, progress: 0 };
const elements = {};
const stored = new Map();
let page;

const messenger = { _displayChatRoom: room => page.rooms.push(room), _hideChatRoom() {} };
Object.assign(globalThis, {
	window: globalThis,
	js: { App: { updateMoney() {}, setTitle() {}, c: messenger } },
	HTMLElement: FakePart,
	customElements: { define: (name, type) => (elements[name] = type) },
	localStorage: { getItem: key => stored.get(key) ?? null, setItem: (key, value) => stored.set(key, value) },
	requestAnimationFrame: callback => page.frames.push(callback),
	Worker: class {
		constructor() {
			page.ticker = this;
		}

		terminate() {
			page.ticker = null;
		}
	},
});
Object.defineProperty(globalThis, 'navigator', { value: { sendBeacon: url => page.beacons.push(url) } });
window.addEventListener = () => {};
window.removeEventListener = () => {};
await import('../../public/js/duel/index.js');

function openTable() {
	const table = new elements['duel-table']();
	Object.assign(table.dataset, { game: String(EXPANZ), file: 'expanz', options: '[]', robotDelay: '5' });
	table.querySelector('.users .field1 .name').textContent = 'Alice';
	table.connectedCallback();
	return table;
}

const click = (table, action) => {
	const button = { dataset: { action } };
	const target = { closest: selector => (selector === '[data-action]' ? button : null) };
	table.handleEvent({ target, preventDefault() {} });
};
const tick = (table, checked, level = '1') => {
	table.querySelector('.robotChoice input').checked = checked;
	table.querySelector('.robotChoice select').value = level;
	table.handleEvent({ target: { closest: selector => (selector === '.robotChoice' ? {} : null) } });
};
const infosOf = table => table.querySelector('#infos').lines;
const opponentOf = table => table.querySelector('.users .field2 .name').textContent;

async function wait(seconds) {
	for (let second = 0; second < seconds; second++) {
		page.ticker?.onmessage();
		for (let frame = 0; frame < 20; frame++) {
			page.now += 50;
			page.frames.splice(0).forEach(callback => callback(page.now));
			page.client?.tick();
			await settle();
		}
	}
}

async function waitForRobot(table) {
	for (let i = 0; i < 200 && opponentOf(table) === ''; i++) {
		await new Promise(resolve => setTimeout(resolve, 10));
	}
}

beforeEach(() => {
	page = {
		frames: [],
		beacons: [],
		rooms: [],
		sounds: [],
		searches: 0,
		scrolls: 0,
		duel: null,
		hasStandby: false,
		started: true,
		ticker: null,
		client: null,
		now: 0,
		robot: [],
		texts: [],
		parts: [],
		filled: [],
		end: null,
		prize: { caps: 0, limit: 0 },
	};
	mock.method(performance, 'now', () => page.now);
	// Le premier nombre donne le premier coup au robot.
	const random = createRandom(3);
	const numbers = [0.9];
	mock.method(Math, 'random', () => numbers.shift() ?? random());
	stored.clear();
	const soundButton = { classList: { contains: name => name === 'on' } };
	globalThis.Audio = class {
		constructor(url) {
			this.play = async () => page.sounds.push(url);
		}
	};
	globalThis.document = {
		hidden: false,
		addEventListener() {},
		removeEventListener() {},
		importNode: name => (page.filled.push(name), null),
		querySelector: selector => (selector === '#siteSound a' ? soundButton : null),
		createElement: name => {
			const part = name === 'game-client' ? (page.client = new FakeGame()) : new FakePart();
			page.parts.push(part);
			return part;
		},
		createTextNode: () => new FakePart(),
	};
	globalThis.fetch = async url => {
		page.searches += url === `duel/search/${EXPANZ}` ? 1 : 0;
		if (url.startsWith('robot/')) {
			page.robot.push(url);
			return Response.json(page.prize);
		}
		if (url === 'duel/invitation/accept') {
			return Response.json({ started: page.started });
		}
		if (url.startsWith('duel/d?')) {
			return Response.json({ messages: [], state: { turn: 1, started: true, time: [300_000, 300_000], end: page.end } });
		}
		return Response.json({ duel: page.duel, hasStandby: page.hasStandby, sugar: { bought: 0, free: 1 } });
	};
});

afterEach(() => mock.restoreAll());

test("un robot vient après 5 secondes, si le joueur l'accepte", async () => {
	const table = openTable();
	tick(table, true, '2');
	click(table, 'search');
	await wait(4);
	assert.equal(opponentOf(table), '');
	assert.equal(table.currentGame, EXPANZ);
	assert.deepEqual(page.beacons, []);

	await wait(1);
	await waitForRobot(table);
	assert.equal(opponentOf(table), 'Robot');
	assert.ok(page.texts.some(text => text.includes('au niveau difficile')));
	assert.deepEqual(page.beacons, [], "quelqu'un peut encore venir");
	assert.ok(table.isOnStandby);
	assert.equal(table.currentGame, null, 'sauf si une vraie partie vient de se faire : elle remplace le robot');
	assert.equal(table.querySelector('#input'), null);
	assert.deepEqual(page.rooms, []);

	const { searches } = page;
	await wait(8);
	assert.equal(page.searches, searches, 'le site ne sait rien de cette partie');
	assert.ok(
		page.client.received.some(([isMine, data]) => !isMine && data[0] === 'robot'),
		'le robot commence',
	);

	globalThis.confirm = () => true;
	js.XmlHttp = { get() {} };
	click(table, 'abandon');
	assert.deepEqual(page.beacons, ['duel/search/cancel']);
	assert.equal(page.ticker, null);
});

async function openRobotTable() {
	const table = openTable();
	tick(table, true);
	click(table, 'search');
	await wait(5);
	await waitForRobot(table);
	return table;
}

test('contre un robot, un joueur absent ne fait plus attendre personne', async () => {
	const table = await openRobotTable();
	assert.ok(table.isOnStandby);
	for (let second = 0; second < 300; second++) page.ticker.onmessage();
	assert.ok(!table.isOnStandby);
	tick(table, true);
	assert.ok(table.isOnStandby, 'il est revenu');
});

test('contre un robot, un joueur choisit de jouer avec qui arrive', async () => {
	const table = await openRobotTable(), invitation = table.querySelector('#invitation');
	const loaded = [];
	js.XmlHttp = { get: path => loaded.push(path) };
	table.showInvitation(1);
	assert.equal(invitation.hidden, false);

	click(table, 'decline');
	assert.deepEqual(page.beacons, ['duel/invitation/decline']);
	table.showInvitation(1);
	assert.equal(invitation.hidden, true, 'la réponse du site était déjà en route');
	assert.ok(table.isPlaying, 'sa partie continue');

	table.showInvitation(null);
	table.showInvitation(2);
	page.started = false;
	click(table, 'accept');
	await settle();
	assert.deepEqual(loaded, [], "l'autre est parti");
	assert.ok(table.isPlaying);

	table.showInvitation(3);
	page.started = true;
	click(table, 'accept');
	await settle();
	assert.deepEqual(loaded, [`game/${EXPANZ}`]);
});

test('un robot laisse aux joueurs déjà contre un robot le temps de venir', async () => {
	const table = openTable();
	page.hasStandby = true;
	tick(table, true);
	click(table, 'search');
	await wait(9);
	assert.equal(opponentOf(table), '');
	await wait(1);
	await waitForRobot(table);
	assert.equal(opponentOf(table), 'Robot');
});

test("la recherche s'arrête quand une partie se joue dans une autre fenêtre", async () => {
	const table = openTable();
	const answer = globalThis.fetch;
	globalThis.fetch = async url => {
		await answer(url);
		return new Response('{}', { status: 409 });
	};
	click(table, 'search');
	await wait(8);
	assert.equal(page.searches, 3);
	assert.equal(page.ticker, null);
	assert.equal(table.isUsed, false);
	assert.match(table.querySelector('#infos .help').textContent, /dans une autre fenêtre/);
});

test('une fenêtre qui perd la main ne cherche plus', async () => {
	const table = openTable();
	const loaded = [];
	js.XmlHttp = { get: path => loaded.push(path) };
	table.stopSearch();
	assert.deepEqual(loaded, [], 'elle ne cherchait rien');
	click(table, 'search');
	await wait(1);
	table.stopSearch();
	assert.deepEqual(page.beacons, ['duel/search/cancel']);
	assert.deepEqual(loaded, [`game/${EXPANZ}`]);
	assert.equal(page.ticker, null);
});

test("les administrateurs choisissent quand vient un robot", async () => {
	const table = openTable();
	table.dataset.robotDelay = '0';
	tick(table, true);
	click(table, 'search');
	await waitForRobot(table);
	assert.equal(opponentOf(table), 'Robot', 'tout de suite');
});

test('une victoire contre un robot rapporte des caps, si le site en donne', async () => {
	page.prize = { caps: 2, limit: 5 };
	const table = openTable();
	tick(table, true);
	click(table, 'search');
	await wait(5);
	await waitForRobot(table);
	assert.deepEqual(page.robot, ['robot/start?level=1;game=1']);
	assert.match(page.texts.join(''), /ne coûte pas de sucre, et une victoire vous rapporte 2 caps\./);

	await wait(1);
	page.client.settings.bridge.win(page.client.settings.player);
	page.client.settings.bridge.end();
	await settle();
	assert.deepEqual(page.robot, ['robot/start?level=1;game=1', 'robot/win'], 'aussitôt : le joueur peut partir');
	// Le robot joue ici sa propre partie, sans fin : il part.
	mock.method(console, 'error', () => {});
	mock.method(Robot.prototype, 'tick', () => {
		throw new Error('The end');
	});
	await wait(3);
	assert.deepEqual(page.robot, ['robot/start?level=1;game=1', 'robot/win']);
	assert.deepEqual(
		page.parts.map(({ textContent }) => textContent).filter(text => /remportez|gagnez/.test(text)),
		['Robot a quitté la partie : vous remportez ce match !', 'Vous gagnez 2 caps !'],
	);
});

test('la page dit à qui est le tour, quand le jeu ne le dit pas', async () => {
	const table = openTable();
	table.dataset.hint = 'Choisissez une couleur.';
	page.duel = { id: 'd', seat: 1, names: ['Alice', 'Bob'], options: [], start: null, opponent: OPPONENT };
	click(table, 'search');
	await wait(1);
	const { bridge } = page.client.settings;
	assert.deepEqual(infosOf(table), ['À vous de jouer !', 'Choisissez une couleur.']);
	assert.deepEqual([...table.querySelector('table').classes], ['p1turn'], 'dès la première image');

	bridge.send(1, ['move'], true);
	assert.deepEqual(infosOf(table), ["C'est au tour de Bob."]);
	assert.deepEqual([...table.querySelector('table').classes], ['p2turn']);
});

test('un robot qui ne comprend pas sa partie abandonne', async () => {
	const table = openTable();
	tick(table, true);
	click(table, 'search');
	await wait(5);
	await waitForRobot(table);
	const errors = mock.method(console, 'error', () => {});
	mock.method(Robot.prototype, 'tick', () => {
		throw new Error('What is this game?');
	});
	await wait(3);

	assert.equal(errors.mock.callCount(), 1, 'la page ne réessaie pas à chaque image');
	assert.ok(table.querySelector('table').classes.has('p2offline'), 'le joueur gagne');
	assert.equal(page.ticker, null);
});

test("aucun robot ne vient sans l'accord du joueur", async () => {
	const table = openTable();
	click(table, 'search');
	await wait(40);
	assert.equal(opponentOf(table), '');
	assert.ok(page.searches >= 40);

	tick(table, true);
	await wait(1);
	await waitForRobot(table);
	assert.equal(opponentOf(table), 'Robot', "le joueur peut l'accepter pendant l'attente");
});

test('un joueur passe avant un robot', async () => {
	const table = openTable();
	tick(table, true);
	click(table, 'search');
	await wait(4);
	page.duel = { id: 'd', seat: 1, names: ['Alice', 'Bob'], options: [], start: null, opponent: OPPONENT };
	await wait(1);
	assert.deepEqual(page.rooms, ['party_d']);
	assert.equal(table.currentGame, EXPANZ);
	assert.deepEqual(page.beacons, []);
});

async function finishDuel(kind, table) {
	const view = openTable(), asked = [];
	for (const name of ['over', 'over-friendly', 'over-table', 'rematch']) {
		view.querySelector(`template[data-name=${name}]`).content = name;
	}
	js.XmlHttp = { get: path => asked.push(['get', path]), act: path => asked.push(['act', path]) };
	page.duel = { id: 'd', seat: 1, kind, table, names: ['Alice', 'Bob'], options: [], start: null, opponent: OPPONENT };
	click(view, 'search');
	await wait(1);
	page.end = { reason: 'finished', winner: 1 };
	await wait(2);
	return { table: view, asked, buttons: page.filled.at(-1) };
}

test('après un match amical, un bouton propose la revanche', async () => {
	const { table, asked, buttons } = await finishDuel('friendly', null);
	assert.equal(buttons, 'rematch');
	assert.equal(table.querySelector('#backButton .opponent').textContent, 'Bob');
	click(table, 'rematch');
	assert.deepEqual(asked, [['act', 'defy/rematch/d']]);
});

test('après un match de table, un bouton ramène à la table', async () => {
	const { table, asked, buttons } = await finishDuel('table', 7);
	assert.equal(buttons, 'over-table');
	click(table, 'table');
	assert.deepEqual(asked, [['get', 'group/7']]);
});

test('après un match au bar, un bouton cherche un autre adversaire', async () => {
	assert.equal((await finishDuel('bar', null)).buttons, 'over');
});

test("un son dit qu'un adversaire est venu, sans attendre le jeu", async () => {
	// Loin des sons des autres tests : deux sons ne sont jamais joués à la fois.
	const later = Date.now() + 1000;
	mock.method(Date, 'now', () => later);
	const table = openTable();
	click(table, 'search');
	await wait(1);
	assert.deepEqual(page.sounds, []);

	page.duel = { id: 'd', seat: 2, names: ['Bob', 'Alice'], options: [], start: null, opponent: OPPONENT };
	page.ticker.onmessage();
	await settle();
	assert.equal(opponentOf(table), '', 'son nom est un lien');
	assert.ok(!page.client.isStarted);
	assert.deepEqual(page.sounds, ['sound/_PartyStarted.mp3']);
});

test("un jeu s'agrandit dans la page, et les suivants gardent cette taille", async () => {
	const table = openTable();
	assert.ok(!table.classes.has('wide'));
	click(table, 'wide');
	assert.ok(table.classes.has('wide'));
	assert.equal(page.scrolls, 1, 'tout le jeu est visible');

	const next = openTable();
	assert.ok(next.classes.has('wide'));
	assert.equal(page.scrolls, 1, "la page ne défile pas d'elle-même à l'ouverture");
	page.duel = { id: 'd', seat: 1, names: ['Alice', 'Bob'], options: [], start: null, opponent: OPPONENT };
	click(next, 'search');
	await wait(1);
	assert.equal(page.scrolls, 2, 'mais quand la partie arrive');

	click(next, 'wide');
	assert.ok(!next.classes.has('wide'));
	assert.equal(page.scrolls, 2);
	assert.ok(!openTable().classes.has('wide'));
});

test('le navigateur garde le choix du joueur', () => {
	const readChoice = () => {
		const table = openTable();
		return [table.querySelector('.robotChoice input').checked, table.querySelector('.robotChoice select').value];
	};
	assert.deepEqual(readChoice(), [false, '1']);
	tick(openTable(), true, '2');
	assert.deepEqual(readChoice(), [true, '2']);
	tick(openTable(), false, '0');
	assert.deepEqual(readChoice(), [false, '0']);
});

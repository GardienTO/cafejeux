// Tout le site, avec une base PostgreSQL en mémoire. L'horloge, Eternaltwin et le juge sont remplacés.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { once } from 'node:events';
import http from 'node:http';
import { after, before, beforeEach } from 'node:test';
import { PGlite } from '@electric-sql/pglite';
import { createApp } from '../../server/app.mjs';
import { configure } from '../../server/config.mjs';
import { provider } from '../../server/controllers/etwin.mjs';
import { DAY, clock } from '../../server/core/clock.mjs';
import * as db from '../../server/core/db.mjs';
import { judge } from '../../server/game/judge.mjs';
import { findPlayer } from '../../server/game/players.mjs';
import { findPurse } from '../../server/game/purses.mjs';
import { loadSettings } from '../../server/game/settings.mjs';
import { assertWellFormed } from './markup.js';

export const AVATAR = 'user/avatar?gfx=0,0,4,0,8,0,3,0,2,0,0,0,3,0,3,6,6,0;gender=0';
const NOON = Date.parse('2026-01-10T12:00:00+01:00');
const ENVIRONMENT = {
	SELF_URL: 'http://localhost:8080',
	ETERNALTWIN_URL: 'https://eternaltwin.test',
	ETERNALTWIN_CLIENT_ID: 'cafejeux@clients',
	ETERNALTWIN_CLIENT_SECRET: 'dev_secret',
};
const NUMERIC = 1700;

/** Le même id Eternaltwin à chaque fois pour un nom. */
export function idOf(name) {
	const hash = createHash('md5').update(name).digest('hex');
	return `${hash.slice(0, 8)}-${hash.slice(8, 12)}-4${hash.slice(13, 16)}-a${hash.slice(17, 20)}-${hash.slice(20)}`;
}

/** PGlite n'a qu'une connexion : une transaction la garde jusqu'à sa fin. */
class Pool {
	queries = 0;
	changes = 0;
	#base = new PGlite({ parsers: { [NUMERIC]: Number } });
	#free = Promise.resolve();

	async #take() {
		const before = this.#free;
		let release;
		this.#free = new Promise(resolve => { release = resolve; });
		await before;
		return release;
	}
	async #execute(text, values) {
		this.queries++;
		if (!values) {
			await this.#base.exec(text);
			return { rows: [], rowCount: 0 };
		}
		const { rows, affectedRows } = await this.#base.query(text, values);
		if (/^\s*(INSERT|UPDATE|DELETE)/i.test(text)) this.changes += affectedRows;
		return { rows, rowCount: affectedRows };
	}
	async query(text, values) {
		const release = await this.#take();
		try { return await this.#execute(text, values); } finally { release(); }
	}
	async connect() {
		const release = await this.#take();
		return { release, query: (text, values) => this.#execute(text, values) };
	}
	end() { return this.#base.close(); }
}

/** Navigateur d'un joueur, ou d'un invité. */
class Browser {
	cookies = new Map();
	#site;
	constructor(site) { this.#site = site; }

	/** `form` : champs d'un formulaire ; `body` : texte envoyé tel quel. */
	async request(method, path, { headers = { 'Sec-Fetch-Site': 'same-origin' }, form, body } = {}) {
		const response = await fetch(`${this.#site.address}/${path.replace(/^\//, '')}`, {
			method,
			redirect: 'manual',
			headers: { ...headers, Cookie: [...this.cookies].map(pair => pair.join('=')).join('; ') },
			body: form ? new URLSearchParams(form).toString() : body,
		});
		for (const line of response.headers.getSetCookie()) {
			const [, name, value] = /^([^=]+)=([^;]*)/.exec(line);
			if (value === '') this.cookies.delete(name);
			else this.cookies.set(name, value);
		}
		return { status: response.status, headers: response.headers, type: response.headers.get('Content-Type'), text: await response.text() };
	}
	async get(path) { return (await this.request('GET', path)).text; }
	async post(path, form) { return (await this.request('POST', path, { form })).text; }
	async state() {
		const { headers } = await this.request('POST', 'oauth/start');
		return new URL(headers.get('Location')).searchParams.get('state');
	}
	/** Le code de connexion est l'identité que rend le faux serveur Eternaltwin. */
	async signIn(name, id = idOf(name)) {
		return this.request('GET', `oauth/callback?${new URLSearchParams({ code: JSON.stringify({ id, name }), state: await this.state() })}`);
	}
	async setUp() {
		await this.post(AVATAR);
		await this.post('user/drink?id=0');
	}
}

class Site {
	address;
	pool = new Pool();
	#players = new Map();

	reset() {
		this.#players.clear();
		let time = NOON;
		clock.now = () => time;
		this.moveClock = to => { time = to; };
	}
	guest() { return new Browser(this); }
	/** Un joueur entre à sa première demande, avec un avatar et la boisson du jour. */
	async call(name, method, path, options) {
		if (!this.#players.has(name)) {
			const browser = this.guest();
			this.#players.set(name, browser);
			await browser.signIn(name);
			await browser.setUp();
		}
		return this.#players.get(name).request(method, path, options);
	}
	async statusOf(name, method, path, form) { return (await this.call(name, method, path, { form })).status; }
	async #ask(name, method, path, form) {
		const { status, type, text } = await this.call(name, method, path, { form });
		assert.equal(status, 200, `${method} ${path}`);
		if (type?.startsWith('text/html') && path !== '/') assertWellFormed(text, path);
		return text;
	}
	visit(name, path) { return this.#ask(name, 'GET', path); }
	submit(name, path, form = {}) { return this.#ask(name, 'POST', path, form); }
	/** Bouton sans formulaire. */
	act(name, path) { return this.submit(name, path); }
	async json(name, method, path, form) { return JSON.parse(await this.#ask(name, method, path, form)); }
	news(name, query = '') { return this.json(name, 'GET', `live${query}`); }

	async player(name) {
		await this.call(name, 'GET', 'head');
		return findPlayer(idOf(name));
	}
	async number(name) { return (await this.player(name)).number; }
	async purse(name) { return findPurse((await this.player(name)).id); }

	/** Les joueurs restent connectés, même après des jours. */
	async wait(seconds) {
		this.moveClock(clock.now() + seconds * 1000);
		await db.run('UPDATE session SET expires_at = :end', { end: clock.now() + DAY });
	}
}

const judgeOfTests = {
	/** Ce que veut le test ; par défaut, il n'y a pas de juge. */
	start: null,
	ruling: { verdict: 'unknown', result: null },
	messages: [],
};

/** fetch refuse quelques ports, comme 6667, que le système peut donner. */
const isRefused = address => fetch(address, { method: 'HEAD' }).then(() => false, error => error.cause?.message === 'bad port');

/** À appeler une fois par fichier de tests. `environment` : réglages en plus de ceux d'un Eternaltwin de test. */
export function openSite(environment = {}) {
	const site = new Site();
	configure({ ...ENVIRONMENT, ...environment });
	let server;
	site.judge = judgeOfTests;
	Object.assign(judge, {
		start: async () => site.judge.start,
		async rule(duel, messages) {
			site.judge.messages = messages;
			return site.judge.ruling;
		},
	});
	provider.identify = async code => JSON.parse(code);

	before(async () => {
		db.usePool(site.pool);
		await db.applySchema();
		site.tables = await db.column(`SELECT tablename FROM pg_tables WHERE schemaname = 'public'`);
		do {
			server?.close();
			server = http.createServer(createApp()).listen(0, '127.0.0.1');
			await once(server, 'listening');
			site.address = `http://127.0.0.1:${server.address().port}`;
		} while (await isRefused(site.address));
	});
	beforeEach(async () => {
		await site.pool.query(`TRUNCATE ${site.tables.join(', ')} RESTART IDENTITY`);
		await loadSettings();
		site.reset();
		Object.assign(site.judge, { start: null, ruling: { verdict: 'unknown', result: null }, messages: [] });
	});
	after(async () => {
		server.closeAllConnections();
		server.close();
		await site.pool.end();
	});
	return site;
}

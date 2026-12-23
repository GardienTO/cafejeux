import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import { settle } from '../support/duel.js';
import { releaseFullScreen, toggleFullScreen } from '../../public/js/duel/full-screen.js';

class FakeDocument extends EventTarget {
	fullscreenElement = null;
	hasGame = true;
	classes = new Set();
	documentElement = {
		classList: { add: name => this.classes.add(name), remove: name => this.classes.delete(name) },
		requestFullscreen: async () => this.#show(this.documentElement),
	};

	async exitFullscreen() {
		this.#show(null);
	}

	/** Touche Échap : la page ne la voit pas. */
	escape() {
		if (this.fullscreenElement === null) {
			this.dispatchEvent(Object.assign(new Event('keydown'), { key: 'Escape' }));
		} else {
			this.#show(null);
		}
	}

	querySelector() {
		return this.hasGame ? {} : null;
	}

	get isLarge() {
		return this.classes.has('largeGame');
	}

	#show(element) {
		this.fullscreenElement = element;
		this.dispatchEvent(new Event('fullscreenchange'));
	}
}

let page;
let places;

beforeEach(() => {
	page = new FakeDocument();
	places = [];
	globalThis.document = page;
	globalThis.window = { scrollY: 120, scrollTo: (...place) => places.push(place) };
});

test("le bouton donne tout l'écran au jeu, puis la page revient où elle était", async () => {
	toggleFullScreen();
	await settle();
	assert.ok(page.isLarge);
	assert.equal(page.fullscreenElement, page.documentElement);
	assert.deepEqual(places, []);

	toggleFullScreen();
	await settle();
	assert.ok(!page.isLarge);
	assert.equal(page.fullscreenElement, null);
	assert.deepEqual(places, [[0, 120]]);
});

test('la page suit quand le navigateur quitte seul le plein écran', async () => {
	toggleFullScreen();
	await settle();
	page.escape();
	assert.ok(!page.isLarge);

	toggleFullScreen();
	await settle();
	assert.ok(page.isLarge, 'le bouton remarche au premier clic');
	page.escape();
});

test('le jeu remplit la fenêtre quand le navigateur refuse le plein écran', async () => {
	const { classList } = page.documentElement;
	for (const requestFullscreen of [undefined, () => Promise.reject(new TypeError('Refused'))]) {
		page.documentElement = { classList, requestFullscreen };
		toggleFullScreen();
		await settle();
		assert.ok(page.isLarge);
		page.escape();
		assert.ok(!page.isLarge);
	}
});

test('le jeu suivant prend aussi le plein écran, mais aucune autre page', async () => {
	const nextPage = () => new Promise(resolve => setTimeout(resolve, 5));
	toggleFullScreen();
	releaseFullScreen();
	await nextPage();
	assert.ok(page.isLarge);

	page.hasGame = false;
	releaseFullScreen();
	await nextPage();
	assert.ok(!page.isLarge);
	assert.equal(page.fullscreenElement, null);

	releaseFullScreen();
	await nextPage();
	assert.deepEqual(places, [[0, 120]], 'plus rien à faire');
});

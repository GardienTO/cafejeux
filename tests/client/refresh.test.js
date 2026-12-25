import assert from 'node:assert/strict';
import { beforeEach, mock, test } from 'node:test';
import { Refresh, isRefreshed } from '../../public/js/live/refresh.js';

let page, reloads, stored, refresh;

beforeEach(() => {
	mock.timers.reset();
	mock.timers.enable({ apis: ['Date'], now: 1_000_000 });
	reloads = 0;
	stored = new Map();
	const listeners = {};
	page = {
		hidden: false,
		body: { dataset: { version: 'old' } },
		elements: {},
		fields: [],
		querySelector: selector => page.elements[selector] ?? null,
		querySelectorAll: () => page.fields,
		addEventListener: (type, listener) => (listeners[type] = listener),
		act: type => listeners[type](),
	};
	refresh = open();
});

const memory = { getItem: key => stored.get(key) ?? null, setItem: (key, value) => stored.set(key, value) };

function open(storage = memory) {
	return new Refresh({ document: page, storage, reload: () => reloads++ });
}

function countReloads(version = 'new', seconds = 30) {
	const before = reloads;
	mock.timers.tick(seconds * 1000);
	refresh.update(version);
	return reloads - before;
}

test('une page se recharge une fois après une mise à jour', () => {
	assert.equal(countReloads('old'), 0);
	assert.equal(countReloads(null), 0, 'le site ne connaît pas sa version');
	assert.equal(countReloads('new'), 1);
	assert.equal(countReloads('new'), 0, "le navigateur a redonné l'ancienne page");
	assert.equal(countReloads('newer'), 1);
});

test('une page attend que le joueur ne fasse rien, sauf si elle est cachée', () => {
	assert.equal(countReloads('new', 10), 0);
	for (const sign of ['pointermove', 'pointerdown', 'keydown', 'wheel']) {
		mock.timers.tick(15_000);
		page.act(sign);
		assert.equal(countReloads('new', 15), 0, sign);
	}
	page.hidden = true;
	assert.equal(countReloads('new', 0), 1);
});

test("rien n'est perdu", () => {
	page.hidden = true;
	const elements = [{ 'duel-table': { isUsed: true } }, { 'duel-recording, [data-unsaved]': {} }];
	for (const shown of elements) {
		page.elements = shown;
		assert.equal(countReloads(), 0, Object.keys(shown)[0]);
	}
	page.elements = { 'duel-table': { isUsed: false } };
	page.fields = [
		{ value: '', defaultValue: '' },
		{ value: 'Salut', defaultValue: '' },
	];
	assert.equal(countReloads(), 0, 'un message pas envoyé');
	page.fields[1].value = '';
	assert.equal(countReloads(), 1);
});

test('un navigateur qui ne garde rien ne se recharge pas sans fin', () => {
	const refuse = () => {
		throw new Error('Refused');
	};
	refresh = open({ getItem: refuse, setItem: refuse });
	assert.equal(countReloads(), 0);
});

test("l'avertissement ne vient que si le joueur actualise lui-même", () => {
	const warns = (type, wasDiscarded = false) => isRefreshed({ type, wasDiscarded, storage: memory });
	assert.equal(warns('navigate'), false);
	assert.equal(warns('reload'), true);
	assert.equal(warns('reload', true), false, 'le navigateur avait oublié cet onglet');
	assert.equal(countReloads('new'), 1);
	assert.equal(warns('reload'), false, 'le site vient de se mettre à jour');
	assert.equal(warns('reload'), true);
});

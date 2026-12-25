import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import { News } from '../../public/js/live/news.js';
import { Windows } from '../../public/js/live/windows.js';

let channels;

beforeEach(() => {
	channels = [];
});

/** Une fenêtre du site, reliée aux autres comme par un BroadcastChannel. */
function open({ isPlaying = false } = {}) {
	const channel = {
		postMessage: data => channels.filter(other => other !== channel).forEach(other => other.onmessage({ data })),
	};
	channels.push(channel);
	const shown = { warning: null, connected: true, searches: true, requests: 0 };
	const client = {
		applyTpl: macro => macro,
		connected: isConnected => (shown.connected = isConnected),
	};
	const page = {
		isPlaying: () => isPlaying,
		stopSearch: () => (shown.searches = false),
		showWindowWarning: html => (shown.warning = html),
		isHidden: () => false,
		isOnStandby: () => false,
	};
	const server = {
		news: () => {
			shown.requests++;
			return Promise.reject(new Error('Coupé'));
		},
	};
	const news = new News({ client, page, chat: { party: null, shown: null }, server });
	const windows = new Windows({ channel, client, page, news });
	windows.takeOver();
	return { shown, news, windows };
}

test('la dernière fenêtre ouverte garde la main', async () => {
	const first = open(), second = open();
	assert.equal(first.shown.warning, 'global@multipleLoginWarning');
	assert.equal(first.shown.searches, false);
	assert.equal(first.shown.connected, false);
	assert.equal(second.shown.warning, null);

	const { requests } = first.shown;
	await first.news.ask();
	assert.equal(first.shown.requests, requests, 'elle ne demande plus rien');
});

test('« Se reconnecter » reprend la main', async () => {
	const first = open(), second = open();
	await new Promise(resolve => setTimeout(resolve));
	const { requests } = first.shown;
	await first.windows.takeOver();
	assert.equal(first.shown.requests, requests + 1);
	assert.equal(second.shown.warning, 'global@multipleLoginWarning');
});

test("une partie n'est jamais coupée", () => {
	const playing = open({ isPlaying: true });
	open();
	assert.equal(playing.shown.warning, null);
	assert.equal(playing.shown.searches, true);
});

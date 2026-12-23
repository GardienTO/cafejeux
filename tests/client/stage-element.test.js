import assert from 'node:assert/strict';
import { test } from 'node:test';
import '../support/stage.js';
import { page } from '../support/page.js';

page.install();
await import('../../public/js/stage/element.js');
const { loadLibrary } = await import('../../public/js/stage/host.js');
// Connus d'avance : le temps du disque ne compte pas.
await loadLibrary('avatar');

const GFX = '0,0,0,0,0,0,0,0,2,0,0,0,3,0,3,6,6,0';

test("l'éditeur d'avatar marche dans la page", async () => {
	const urls = [];
	globalThis.js = { XmlHttp: { act: url => urls.push(url) } };
	page.size = { width: '500px', height: '290px' };
	const variables = new URLSearchParams({ url: 'user/avatar', avatarurl: 'avatar', gfx: GFX });
	const { element, ready } = page.add('stage-player', { animation: 'editor', variables: String(variables) });
	await ready;
	const canvas = element.firstElementChild;
	await page.wait(100);
	assert.deepEqual([canvas.width, canvas.height], [500, 290]);

	for (const [x, y] of [
		[160, 157],
		[185, 221],
		[185, 221],
		[185, 221],
	]) {
		const place = { clientX: 100 + x, clientY: 50 + y };
		page.send(canvas, 'pointermove', place);
		await page.wait(4);
		assert.equal(canvas.style.cursor, 'pointer');
		page.send(canvas, 'pointerdown', place);
		page.send(canvas, 'pointerup', place);
		await page.wait(60);
	}
	assert.equal(urls.length, 1);
	assert.match(urls[0], /^user\/avatar\?gfx=[\d,]+;gender=1$/);

	element.disconnectedCallback();
	assert.equal(page.frames.length, 0);
	assert.equal(element.children.length, 0);
});

test("rien n'est dessiné hors de vue", async () => {
	page.size = { width: '48px', height: '70px' };
	const variables = new URLSearchParams({ avatarurl: 'avatar', gfx: GFX, dir: '0' });
	const { element, ready } = page.add('stage-player', { animation: 'viewer', variables: String(variables) });
	await ready;
	page.scroll(false);
	const canvas = element.firstElementChild;
	await page.wait(10);
	assert.deepEqual([canvas.width, canvas.height], [300, 150], 'pas encore utilisé');
	page.scroll(true);
	await page.wait(1);
	assert.deepEqual([canvas.width, canvas.height], [48, 70]);

	element.disconnectedCallback();
	assert.equal(page.observers.size, 0);
});

test("le clic droit ouvre le menu d'un membre de la salle", async () => {
	const calls = [];
	globalThis.haxe = { remoting: { FlashJsConnection: { flashCall: (...values) => (calls.push(values), 'n') } } };
	page.size = { width: '420px', height: '350px' };
	const variables = new URLSearchParams({
		gid: '1',
		me: '9',
		raw: '',
		date: '2026-01-10 12:00:00',
		chat: 'table_1',
		avatarurl: 'avatar',
		maxusers: '3',
		seed: '1',
	});
	const { element, ready } = page.add('stage-player', {
		animation: 'rooms',
		name: 'rooms',
		variables: String(variables),
	});
	await ready;
	assert.equal(element.id, 'rooms');
	const canvas = element.firstElementChild;
	await page.wait(150);
	const gfx = encodeURIComponent(GFX);
	const bob = `oy2:_uoy4:_uidi3y5:_namey3:Bobgy2:_gy${gfx.length}:${gfx}y2:_di0y2:_sfy2:_mng`;
	element.call('flashJsRemotingCall', '_cj_chat_table_1', 'api.;jj6_', `aa${bob}hh`);
	await page.wait(150);

	for (let y = 40; y < 330 && page.body.children.length === 0; y += 10) {
		for (let x = 20; x < 400 && page.body.children.length === 0; x += 10) {
			page.send(canvas, 'pointermove', { clientX: 100 + x, clientY: 50 + y });
			await page.wait(2);
			page.send(canvas, 'contextmenu', { pageX: 1, pageY: 2 });
		}
	}
	const menu = page.body.children[0];
	assert.deepEqual(
		menu.children.map(({ textContent }) => textContent),
		['Fiche BOB', 'Match sur cette table !', 'Match amical', 'Envoyer un mail', 'Ajouter à mes amis'],
	);
	page.send(menu.children[2], 'click');
	await page.wait(4);
	assert.deepEqual(page.body.children, []);
	assert.equal(calls.at(-1)[2], 'api.{}B5');
	assert.ok(calls.at(-1)[3].includes('user%2F3%2Fdefy'));
	element.disconnectedCallback();
});

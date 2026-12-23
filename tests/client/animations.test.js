import { createCanvas } from '@napi-rs/canvas';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { NODE } from '../../public/js/stage/faces.js';
import { play } from '../support/stage.js';

const GFX = '0,0,0,0,0,0,0,0,2,0,0,0,3,0,3,6,6,0';

test('un avatar est dessiné', async () => {
	const variables = { gfx: GFX, avatarurl: 'avatar', dir: '0' };
	const avatar = await play('viewer', { width: 48, height: 70, variables });
	await avatar.wait(10);
	assert.deepEqual(avatar.errors, []);
	assert.ok(avatar.colors(0, 0, 48, 70) > 15);
});

test("un avatar immobile n'est dessiné qu'une fois", async () => {
	const variables = { gfx: GFX, avatarurl: 'avatar', dir: '0' };
	const avatar = await play('viewer', { width: 48, height: 70, variables });
	await avatar.wait(10);
	const canvas = createCanvas(48, 70);
	const count = async () => {
		let drawings = 0;
		for (let image = 0; image < 60; image++) {
			await avatar.wait(1);
			drawings += avatar.stage.render(canvas) ? 1 : 0;
		}
		return drawings;
	};
	assert.equal(await count(), 1);

	// Les autres visages sont là aussi, cachés, et ne cessent de bouger.
	const [face] = avatar.stage.root.children[0].children.filter(({ name }) => name.startsWith('mc_bouille'));
	const hidden = face.children.find(({ isVisible, frames }) => !isVisible && frames.length > 1);
	hidden.face._visible = true;
	assert.ok((await count()) > 20);
});

test('ce qui limite un autre dessin compte même caché', async () => {
	const variables = { gfx: GFX, avatarurl: 'avatar', dir: '0' };
	const { stage } = await play('viewer', { width: 48, height: 70, variables });
	const add = (parent, name) => stage.language.call(parent, 'createEmptyMovieClip', name, 1 + parent[NODE].children.length);
	const picture = add(stage.root.face, 'picture');
	const drawer = add(stage.root.face, 'drawer');
	const box = add(drawer, 'box');
	const mask = add(box, 'mask');
	drawer._visible = false;
	let { version } = stage.root;
	box._x = 5;
	assert.equal(stage.root.version, version);

	picture.setMask(mask);
	({ version } = stage.root);
	box._x = 10;
	assert.notEqual(stage.root.version, version);
	picture.setMask(null);
	assert.equal(stage.masks.size, 0);
});

test("l'éditeur envoie l'avatar choisi", async () => {
	const urls = [];
	const editor = await play('editor', {
		width: 500,
		height: 290,
		variables: { url: 'user/avatar', avatarurl: 'avatar', gfx: GFX },
		host: { openUrl: url => urls.push(url) },
	});
	await editor.wait(60);
	// Femme, page suivante, haut d'une autre couleur, dernière page, « JOUER ! »
	for (const [x, y] of [
		[160, 157],
		[185, 221],
		[420, 112],
		[185, 221],
		[185, 221],
	]) {
		await editor.click(x, y);
		await editor.wait(30);
	}
	assert.deepEqual(editor.errors, []);
	assert.equal(urls.length, 1);
	assert.match(decodeURIComponent(urls[0]), /^javascript:js\.XmlHttp\.get\('user\/avatar\?gfx=[\d,]+;gender=1'\)$/);
	assert.ok(!decodeURIComponent(urls[0]).includes(GFX));
});

test('les chaises derrière une table sont dessinées avant elle', async () => {
	const { stage, wait } = await play('rooms', {
		width: 420,
		height: 350,
		variables: { gid: '1', me: '9', raw: '', date: '2026-01-10 12:00:00', chat: 'table_1', maxusers: '3', seed: '1' },
		host: { call: () => null, openUrl: () => {} },
	});
	await wait(80);
	const furniture = [];
	const look = node =>
		(node.children ?? []).forEach(child => {
			const [x, y] = child.matrix.slice(4);
			furniture.push({ symbolName: child.symbolName, depth: child.depth, x, y });
			look(child);
		});
	look(stage.root);
	const find = type => furniture.filter(({ symbolName }) => symbolName === type);
	const tables = find('mc_tables');
	assert.equal(tables.length, 2);
	for (const table of tables) {
		// Chaises du côté du mur. Les autres sont au plus 180 unités au-dessus de la table.
		const behind = find('mc_chairs').filter(({ x, y }) => Math.abs(x - table.x) < 1500 && y < table.y - 300);
		assert.ok(behind.length >= 2);
		assert.ok(
			behind.every(({ depth }) => depth < table.depth),
			'une chaise cacherait le bord de la table',
		);
	}
});

test("la salle d'une table montre ses membres et dit leurs déplacements", async () => {
	const calls = [];
	const room = await play('rooms', {
		width: 420,
		height: 350,
		variables: {
			gid: '1',
			me: '9',
			raw: '',
			date: '2026-01-10 12:00:00',
			chat: 'table_1',
			avatarurl: 'avatar',
			maxusers: '3',
			seed: '1',
		},
		host: { call: (...values) => (calls.push(values), values[0].startsWith('haxe') ? 'n' : null), openUrl: () => {} },
	});
	await room.wait(80);
	assert.equal(calls.at(-1)[3], 'api.}tepB', 'la salle demande ses membres');

	const gfx = encodeURIComponent(GFX);
	const member = (number, name) =>
		`oy2:_uoy4:_uidi${number}y5:_namey${name.length}:${name}gy2:_gy${gfx.length}:${gfx}y2:_di0y2:_sfy2:_mng`;
	room.stage.call('flashJsRemotingCall', '_cj_chat_table_1', 'api.;jj6_', `aa${member(9, 'Alice')}hh`);
	await room.wait(80);
	await room.click(90, 105);
	assert.equal(calls.at(-1)[3], 'api.;P4,A(');

	// Chaque membre peut rebouger dès que l'avatar est arrivé.
	calls.length = 0;
	await room.wait(12);
	await room.click(250, 250);
	assert.deepEqual(
		calls.map(([, , , name]) => name),
		['api.;P4,A('],
	);
	assert.deepEqual(room.errors, []);
});

import { createCanvas } from '@napi-rs/canvas';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Surface } from '../../public/js/stage/renderer.js';
import { playGame, startMatch } from '../support/match.js';
import { play } from '../support/stage.js';

/** Expanz une fois les départs choisis, avec le milieu de la première case qu'on peut prendre. */
async function startExpanz() {
	const match = await startMatch('expanz', { seed: 3 });
	await match.wait(60);
	for (const [x, y] of [
		[45, 45],
		[255, 245],
	]) {
		const client = match.active;
		client.move(x, y);
		await match.wait(2);
		client.press();
		client.release();
		await match.wait(60);
	}
	const client = match.active;
	const middles = Array.from({ length: 400 }, (_, i) => [(i % 20) * 15 + 7.5, Math.floor(i / 20) * 15 + 7.5]);
	return { match, client, middle: middles.find(middle => client.move(...middle)) };
}

test('Expanz : une case reste choisie tant que la souris est dessus', async () => {
	const {
		match,
		client,
		middle: [x, y],
	} = await startExpanz();
	for (const [dx, dy] of [
		[0, 0],
		[7, 7],
		[-7, 7],
		[7, -7],
		[-7, -7],
	]) {
		client.move(x + dx, y + dy);
		for (let image = 0; image < 12; image++) {
			await match.wait(1);
			assert.equal(client.stage.pointer.cursor, 'pointer', `${dx},${dy} à l'image ${image}`);
		}
	}
});

test('Expanz : tout ce qui clignote peut être choisi', async () => {
	const { match, client, middle } = await startExpanz();
	client.move(...middle);
	await match.wait(20);
	const size = 300;
	const canvas = createCanvas(size, size);
	const blinking = new Set();
	let first = null;
	for (let image = 0; image < 24; image++) {
		await match.wait(1);
		client.stage.render(canvas, [1, 0, 0]);
		const { data } = canvas.getContext('2d').getImageData(0, 0, size, size);
		first ??= data;
		for (let i = 0; i < size * size; i++) {
			if ([0, 1, 2].some(color => Math.abs(data[i * 4 + color] - first[i * 4 + color]) > 12)) {
				blinking.add(`${Math.floor((i % size) / 15)},${Math.floor(i / size / 15)}`);
			}
		}
	}
	assert.ok(blinking.size > 0);
	for (const square of blinking) {
		const [column, row] = square.split(',').map(Number);
		assert.ok(client.move(column * 15 + 7.5, row * 15 + 7.5), `${square} clignote`);
	}
});

test('Ferme : pas de ligne entre les images du voile sur le tour adverse', async () => {
	const match = await startMatch('ferme', { seed: 1 });
	await match.wait(100);
	const veilOf = ({ stage }) =>
		stage.root.children.flatMap(({ children }) => children ?? []).find(({ symbolName }) => symbolName === 'invisible');
	const { stage } = match.clients.find(client => veilOf(client)?.isHidden === false);
	const size = 450;
	const canvas = createCanvas(size, size);
	for (let image = 0; image < 20; image++) {
		await match.wait(1);
		stage.render(canvas, [1.5, 0, 0]);
		const { data } = canvas.getContext('2d').getImageData(0, 0, size, size);
		const green = (x, y) => data[(y * size + x) * 4 + 1];
		for (let x = 1; x < size - 1; x++) {
			let brighter = 0;
			for (let y = 0; y < size; y += 3) {
				brighter += green(x, y) - (green(x - 1, y) + green(x + 1, y)) / 2 > 1 ? 1 : 0;
			}
			assert.ok(brighter < (size / 3) * 0.8, `ligne en ${x}`);
		}
	}
});

async function countDrawings(file) {
	const match = await startMatch(file, { seed: 3 });
	await match.wait(200);
	const { stage } = match.active;
	const canvas = createCanvas(300, 300);
	stage.render(canvas, [1, 0, 0]);
	let count = 0;
	for (let image = 0; image < 40; image++) {
		await match.wait(1);
		count += stage.render(canvas, [1, 0, 0]) ? 1 : 0;
	}
	return count;
}

for (const file of ['quat', 'hordes', 'trifus', 'crumble']) {
	test(`${file} : rien n'est dessiné tant que rien ne bouge`, async () => {
		assert.equal(await countDrawings(file), 0);
	});
}

for (const file of ['marbil', 'magmax', 'ferme']) {
	test(`${file} : ce qui est gardé d'une image à l'autre ne change rien au dessin`, async () => {
		const match = await startMatch(file, { seed: 4 });
		const [client] = match.clients;
		const { stage } = client;
		const size = 300;
		const canvas = createCanvas(size, size);
		const pixelsOf = one => one.getContext('2d').getImageData(0, 0, size, size).data;
		const image = client.image.bind(client);
		let count = 0;
		client.image = () => {
			image();
			stage.render(canvas, [1, 0, 0]);
			if (++count % 25 === 0) {
				const fresh = createCanvas(size, size);
				new Surface(fresh, [0.05, 0, 0, 0.05, 0, 0]).draw(stage.root);
				const [kept, made] = [canvas, fresh].map(pixelsOf);
				assert.ok(
					kept.every((value, i) => Math.abs(value - made[i]) <= 12),
					`image ${count}`,
				);
			}
		};
		await match.wait(80);
		await playGame(file, match, { seed: 4, steps: 4 });
		assert.ok(count > 100);
	});
}

test("pas de trou dans le mur d'une salle", async () => {
	const [width, height] = [420, 350];
	const variables = {
		gid: '1',
		me: '9',
		raw: '',
		date: '2026-01-10 12:00:00',
		chat: 'table_1',
		avatarurl: 'avatar',
		maxusers: '3',
		seed: '1',
	};
	const { stage, wait } = await play('rooms', { width, height, variables, host: { call: () => null, openUrl() {} } });
	await wait(80);
	for (const density of [1, 2]) {
		const canvas = createCanvas(width * density, height * density);
		stage.render(canvas, [density, 0, 0]);
		const { data } = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height);
		assert.ok(
			data.every((value, i) => i % 4 !== 3 || value === 255),
			`à la densité ${density}`,
		);
	}
});

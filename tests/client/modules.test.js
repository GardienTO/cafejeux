import assert from 'node:assert/strict';
import { glob, readFile } from 'node:fs/promises';
import { posix } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const project = new URL('../../', import.meta.url);
const read = path => readFile(new URL(path, project), 'utf8');
const list = (text, pattern) => [...text.matchAll(pattern)].map(([, path]) => path);

async function findImported(entries) {
	const imported = new Set();
	const pending = [...entries];
	while (pending.length > 0) {
		const file = pending.shift();
		for (const path of list(await read(`public/${file}`), /^(?:import|export)\b[^;']*'(\.[^']+)';/gm)) {
			const module = posix.join(posix.dirname(file), path);
			if (!imported.has(module)) {
				imported.add(module);
				pending.push(module);
			}
		}
	}
	return [...imported].filter(module => !entries.includes(module)).sort();
}

test('la première page annonce tous les modules', async () => {
	const entries = list(await read('server/templates/layout.html.twig'), /<script src="([^"]+)" type="module">/g);
	const announced = list(await read('server/templates/modules.html.twig'), /<link rel="modulepreload" href="([^"]+)">/g);
	assert.ok(entries.length > 3);
	assert.deepEqual(announced, await findImported(entries), 'server/templates/modules.html.twig doit avoir la même liste');
});

/**
 * Le client d'origine est plus vieux que certains objets des navigateurs, et a les siens sous les mêmes noms. Un module
 * qui s'en servirait marcherait partout sauf dans la page : un tir de Marbils s'arrêtait à mi-chemin.
 */
test("les scripts se passent de ce que le client d'origine remplace", async () => {
	const original = 'public/js/legacy-client.js';
	const replaced = new Set(list(await read(original), /^([A-Za-z]+) = /gm).filter(name => name in globalThis));
	assert.deepEqual([...replaced], ['Reflect']);

	const files = [];
	for await (const file of glob('public/{js,animations}/**/*.js', { cwd: fileURLToPath(project) })) {
		files.push(posix.join(...file.split(/[\\/]/)));
	}
	assert.ok(files.length > 80, String(files.length));
	for (const file of files.filter(name => name !== original)) {
		const code = (await read(file)).replace(/\/\*[^]*?\*\/|\/\/.*/g, '');
		assert.doesNotMatch(code, /(?<![\w$."'])Reflect\b/, file);
	}
});

import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import vm from 'node:vm';

const code = await readFile(new URL('../../public/js/actions.js', import.meta.url), 'utf8');

/** Lance le script après un client d'origine réduit à ce qu'il utilise. `type` est celui de toutes les réponses. */
function install({ type = null, text = '' } = {}) {
	const window = {
		Hash: class {},
		js: {
			XmlHttp: { lockButton: null },
			XMLHttpRequest: class {
				get responseText() {
					return text;
				}

				getResponseHeader() {
					return type;
				}
			},
		},
	};
	vm.runInNewContext(code, { window });
	return window.js;
}

test('une action est une requête POST, qui bloque le bouton sous la souris', () => {
	const js = install();
	const calls = [];
	js.XmlHttp.postHash = (url, values) => calls.push([url, Object.keys(values), js.XmlHttp.lockButton]);
	js.XmlHttp.act('bank/take', 'button');
	js.XmlHttp.act('bank/take');
	assert.deepEqual(calls, [
		['bank/take', [], 'button'],
		['bank/take', [], null],
	]);
	assert.equal(js.XmlHttp.lockButton, null);
});

test('le client ne lit que les pages et les modèles', () => {
	const text = '<fill id="main"></fill>';
	const read = type => new (install({ type, text }).XMLHttpRequest)().responseText;
	assert.equal(read('text/html; charset=utf-8'), text);
	assert.equal(read(null), text);
	assert.equal(read('application/json'), '');
	assert.equal(read('text/plain'), '');
});

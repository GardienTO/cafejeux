import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readConfig } from '../../server/config.mjs';

const ETERNALTWIN = {
	ETERNALTWIN_URL: 'http://localhost:50320/', ETERNALTWIN_CLIENT_ID: 'cafejeux@clients', ETERNALTWIN_CLIENT_SECRET: 'dev_secret',
};
const ID = '9f310484-963b-446b-af69-797feec6813f';

test('réglages de développement', () => {
	const config = readConfig(ETERNALTWIN);
	assert.deepEqual(config.eternaltwin, {
		uri: 'http://localhost:50320', api: 'http://localhost:50320', id: 'cafejeux@clients', secret: 'dev_secret',
		callback: 'http://localhost:8080/oauth/callback',
	});
	assert.deepEqual([config.port, config.origin], [8080, 'http://localhost:8080']);
	assert.ok(config.isLocal && !config.isSecure);
});
/** Fichier .env écrit par Katal (docs/auto.md de son dépôt). */
test("réglages d'Eternaltwin", () => {
	const config = readConfig({
		NODE_ENV: 'production', APP_ENV: 'prod', PORT: '50100', SELF_URL: 'https://cafejeux.eternaltwin.org/',
		ETERNALTWIN_URL: 'https://eternaltwin.org/', ETERNALTWIN_CLIENT_ID: 'cafejeux@clients', ETERNALTWIN_CLIENT_SECRET: 'x',
		ETERNALTWIN_APP: 'cafejeux', ETERNALTWIN_CHANNEL: 'production', CAFEJEUX_ADMINISTRATORS: ` ${ID} , `,
		DATABASE_URL: 'postgresql://main:x@localhost:5432/cafejeux.production?version=17&charset=utf8',
	});
	assert.equal(config.eternaltwin.callback, 'https://cafejeux.eternaltwin.org/oauth/callback');
	assert.deepEqual([config.port, config.isSecure, config.isLocal, config.administrators], [50100, true, false, [ID]]);
});
test("sans réglage, l'administrateur est l'auteur du portage", () => {
	const administrators = value => readConfig({ ...ETERNALTWIN, ETERNALTWIN_CLIENT_SECRET: 'x', CAFEJEUX_ADMINISTRATORS: value }).administrators;
	const author = ['6969408d-8faa-4884-b1d1-7bf9a3b7bff0'];
	assert.deepEqual([undefined, '', ID, 'aucun'].map(administrators), [author, author, [ID], []]);
});
const REFUSED = {
	"pas d'Eternaltwin": {},
	'pas une adresse web': { ...ETERNALTWIN, SELF_URL: 'ftp://example.org' },
	'adresse avec des champs': { ...ETERNALTWIN, SELF_URL: 'http://example.org/game?a=b' },
	"dossier d'un autre site": { ...ETERNALTWIN, SELF_URL: 'http://example.org/cafejeux' },
	'Eternaltwin dans un dossier': { ...ETERNALTWIN, ETERNALTWIN_URL: 'http://example.org/eternaltwin' },
	'pas de secret': { ...ETERNALTWIN, ETERNALTWIN_CLIENT_SECRET: '' },
	'secret de développement en ligne': { ...ETERNALTWIN, SELF_URL: 'https://cafejeux.example.org' },
	'administrateur nommé en ligne': {
		...ETERNALTWIN, SELF_URL: 'https://cafejeux.example.org', ETERNALTWIN_CLIENT_SECRET: 'x', CAFEJEUX_ADMINISTRATORS: 'Alice',
	},
	'administrateur nommé avec le vrai Eternaltwin': { ...ETERNALTWIN, ETERNALTWIN_CLIENT_SECRET: 'x', CAFEJEUX_ADMINISTRATORS: 'Alice' },
};
for (const [name, env] of Object.entries(REFUSED)) test(`refusé : ${name}`, () => { assert.throws(() => readConfig(env)); });

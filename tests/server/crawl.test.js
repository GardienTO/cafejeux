import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { PUBLIC } from '../../server/config.mjs';
import { HOUR, SECOND, now } from '../../server/core/clock.mjs';
import * as db from '../../server/core/db.mjs';
import { sendChallenge } from '../../server/game/challenges.mjs';
import { createDuel } from '../../server/game/duels.mjs';
import { createThread, postAtTable, reply } from '../../server/game/forums.mjs';
import { isBusy } from '../../server/game/matchmaker.mjs';
import { announce, notify, sendMessage } from '../../server/game/messages.mjs';
import { addArticle } from '../../server/game/news.mjs';
import { FOREVER } from '../../server/game/players.mjs';
import { earnCaps, earnSugar } from '../../server/game/purses.mjs';
import { saveClosedGames, saveNotice } from '../../server/game/settings.mjs';
import { report } from '../../server/game/staff.mjs';
import { findTable, joinTable, saveTable } from '../../server/game/tables.mjs';
import { decode, excludes } from '../support/markup.js';
import { idOf, openSite } from '../support/site.js';
import { createTableOf } from '../support/tables.js';

const MAX_PAGES = 900;
/** Ouvertes à la fin, du plus grand numéro au plus petit : le premier message d'un sujet emporte les autres. */
const LAST_PAGES = /user\/logout|\/delete|deletePost|\/kick|\/part$|remContact|remBlack/;
/** Pages qui retiennent que le joueur les a lues. Les autres ne changent rien. */
const READING = /^GET (forum\/thread\/\d+|pvmsg\/\d+|group\/\d+\/forum)(\?|$)/;
const site = openSite({ CAFEJEUX_ADMINISTRATORS: idOf('Alice') });

async function prepareTable(owner, member, name) {
	const { id } = await createTableOf(site, owner, { name, games: [5, 6], members: [member] });
	await saveTable(id, {
		description: 'Une [cite]citation[/cite]', logo: 'https://example.org/logo.png?a=1&b=2', advert: 'Rejoignez-nous <3', advert_at: now(),
	});
	await postAtTable(id, idOf(member), 'Premier message');
	await createDuel({ gameId: 5, kind: 'table', tableId: id, players: { 1: idOf(owner), 2: idOf(member) }, paid: { 1: null, 2: null }, options: [] });
	await saveTable(id, { accepts_everybody: false });
	await joinTable(await findTable(id), (await site.player('Carol')).id);
	return id;
}
/** Un peu de tout. */
async function prepare() {
	const alice = await site.player('Alice'), bob = await site.player('Bob');
	await earnSugar(alice.id, 500);
	await earnCaps(alice.id, 3000);
	const thread = await createThread(5, bob.id, 'Bonjour', '*Salut* //à// toutes & tous <b> :)');
	for (let i = 0; i < 40; i++) await reply(thread, bob.id, `Message ${i}`);
	await prepareTable('Alice', 'Bob', 'Les « habitués »');
	const table = await prepareTable('Bob', 'Alice', "L'autre & <b>");
	// Les parties des tables, que personne ne joue, se terminent quand quelqu'un les regarde.
	await site.wait(HOUR / SECOND);
	for (const { id } of [alice, bob]) await isBusy(id);
	await sendChallenge(bob.id, alice.id, 5, table);

	await sendMessage(bob.id, alice.id, 'Salut & <b>', 'Voici un [lien]https://example.org/?a=1&b=2[/lien]');
	for (const [kind, author, data] of [
		['gift', bob.id, { amount: 5 }], ['sponsored', bob.id], ['loyalty'], ['first_victory'], ['ten_games'], ['level'],
		['present', null, { currency: 'brown', amount: 5, reason: 'Merci & <b>' }],
		['report', bob.id, { context: 'Chat', author: 'Bob', number: 2, text: 'a\n<b>' }],
	]) await notify(kind, alice.id, author, data);
	await announce(alice.id, 'Des nouvelles', '*Bonjour* à toutes & tous');
	await addArticle({ title: 'Une « nouvelle » & <b>', content: '*Bonjour*', picture: 'bonus' });
	await saveNotice('Tournoi & <b> ce soir', FOREVER);
	await saveClosedGames([6]);
	await report(alice, bob, 'post 1', 'Chat', 'a\n<b>');
}

const all = (pattern, text) => [...text.matchAll(pattern)].map(([, group]) => group);
const idsOf = html => all(/\bid="([^"]+)"/g, html);
/** Ce que le joueur peut cliquer, et ce que la page demande elle-même. */
const linksOf = html => [
	...[...html.matchAll(/js\.XmlHttp\.(get|act)\(('|&#039;)(.*?)\2/g)].map(([, kind, , text]) => `${kind === 'get' ? 'GET' : 'POST'} ${decode(text)}`),
	...all(/<load>([^<]*)<\/load>/g, html).map(text => `GET ${decode(text)}`),
];
async function checkForms(html, page) {
	for (const target of new Set(all(/js\.XmlHttp\.post\('([^']+)'/g, html).map(decode))) {
		// Une adresse inconnue répond 404 avant de lire le formulaire, et une page connue refuse ce faux joueur autrement.
		const { status, text } = await site.guest().request('POST', target);
		assert.ok(status === 200 && text === '<reboot/>', `${page} envoie un formulaire à ${target}`);
	}
}

test('chaque lien mène à une page valide', async () => {
	await prepare();
	const visited = new Set(), openedFrom = {}, edges = [];
	const next = ['head', 'game', 'user/drink', 'user/avatar', 'user/options'].map(page => `GET ${page}`), last = [];
	// Les tables ne sont quittées qu'à la fin.
	const exits = [];
	const layout = idsOf((await site.call('Alice', 'GET', '/')).text);
	// Ids à l'écran après chaque page, et ceux que la page a remplacés.
	const ids = {}, targets = {};
	for (let click; (click = next.shift() ?? last.pop() ?? exits.shift());) {
		if (visited.has(click)) continue;
		visited.add(click);
		assert.ok(visited.size < MAX_PAGES, 'les adresses ne doivent pas grandir sans fin');
		const [method, page] = click.split(/ (.*)/);
		if (page === 'user/logout') continue;
		const before = site.pool.changes;
		const html = await (method === 'GET' ? site.visit('Alice', page) : site.act('Alice', page));
		if (method === 'GET' && !READING.test(click)) assert.equal(site.pool.changes, before, `${page} ne doit rien changer`);
		assert.notEqual(html, '<reboot/>', click);
		excludes(html, '<script', click);
		for (const file of all(/["'=]\/?((?:img|games|play|css|js|ctpl|animations)\/[\w./-]+\.\w+)/g, decode(html))) {
			assert.ok(existsSync(path.join(PUBLIC, file)), `${page} : ${file}`);
		}
		await checkForms(html, page);

		targets[click] = all(/<fill id="([^"]+)"/g, html);
		const context = targets[click].includes('main') ? layout : ids[openedFrom[click]] ?? layout;
		ids[click] = [...idsOf(html), ...context];
		for (const link of linksOf(html)) {
			openedFrom[link] ??= click;
			edges.push([click, link]);
			if (/ group\/\d+\/(part$|delete)/.test(link) && !link.includes('deletePost')) exits.push(link);
			else (LAST_PAGES.test(link) ? last : next).push(link);
		}
		last.sort((a, b) => a.localeCompare(b, 'fr', { numeric: true }));
	}
	assert.ok(visited.size > 150, `la recherche doit trouver quelque chose : ${visited.size}`);
	const dead = edges.filter(([from, to]) => targets[to]?.some(id => !ids[from].includes(id))).map(edge => edge.join(' -> '));
	assert.deepEqual([...new Set(dead)], [], "ces liens remplissent un élément absent de l'écran");
	assert.equal(await db.count('SELECT COUNT(*) FROM game_table WHERE owner_id = :id', { id: idOf('Alice') }), 0, 'tout a été cliqué');
});

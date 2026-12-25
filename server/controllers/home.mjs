// Première page, barre du haut, présentation, nouveautés et aide.
import { randomBytes } from 'node:crypto';
import { found } from '../core/http.mjs';
import { DAY, now, today } from '../core/clock.mjs';
import { hash, readCookie, writeCookie } from '../core/session.mjs';
import { comeIn } from '../game/chat.mjs';
import { contactsOf } from '../game/contacts.mjs';
import { drinkOfDay } from '../game/drinks.mjs';
import { GAMES, prototypes, releasedGames } from '../game/games.mjs';
import { waitingPlayers } from '../game/matchmaker.mjs';
import { countUnread } from '../game/messages.mjs';
import { latestNews } from '../game/news.mjs';
import { nextStep } from '../game/players.mjs';
import { findPurse } from '../game/purses.mjs';
import { closure, notice } from '../game/settings.mjs';
import { drinksOf } from '../game/shop.mjs';
import { countReports, isModerator } from '../game/staff.mjs';
import { tablesOf } from '../game/tables.mjs';
import { keepTrace, networkOf } from '../game/traces.mjs';
import { currentPlayer, isOpenFor } from '../guards.mjs';

const DEVICE_COOKIE = 'cafejeux-device';
const START_PAGES = {
	'static/present': 'static/present.html.twig', 'user/avatar': 'player/avatar.html.twig', 'user/drink': 'player/drink.html.twig',
	game: 'game/list.html.twig',
};
const HELP_SECTIONS = [
	'firstSteps', 'group', 'tokens', 'prizeTokens', 'ranking', 'xp', 'furns', 'faq', 'forum', 'history', 'connection', 'contact',
];

async function toolbar(player) {
	const common = { player, notice: notice(now()) };
	if (player === null) return { ...common, drink: null, purse: null, tables: [], unread: 0, blocked: [], is_staff: false, reports: 0 };
	const isStaff = isModerator(player);
	return {
		...common,
		drink: await drinkOfDay(player.id),
		purse: await findPurse(player.id),
		tables: await tablesOf(player.id),
		unread: await countUnread(player.id),
		blocked: (await contactsOf(player.id, 'blocked')).map(other => other.number),
		is_staff: isStaff,
		reports: isStaff ? await countReports() : 0,
	};
}

/** Une écriture par jour et par endroit, au plus. */
async function trace(req, res, player) {
	const known = readCookie(req, DEVICE_COOKIE), device = /^[0-9a-f]{64}$/.test(known ?? '') ? known : randomBytes(32).toString('hex');
	if (device !== known) writeCookie(res, DEVICE_COOKIE, device, { maxAge: 365 * DAY });
	const network = networkOf(req.ip), place = `${today()} ${network} ${device.slice(0, 8)}`;
	if (req.session.get('place') === place) return;
	await keepTrace(player.id, { network, device: hash(device), agent: req.get('User-Agent') });
	await req.session.save({ place });
}

/** La page entière ; le client charge ensuite les autres dedans. */
export async function index(req, res) {
	const player = await currentPlayer(req);
	// Numéro du joueur qui a donné cette adresse.
	if (player === null && req.query.hasInteger('ref')) await req.session.save({ sponsor: req.query.integer('ref') });
	if (player !== null) await trace(req, res, player);
	if (!isOpenFor(player)) return res.page('closed', { player, closure: closure() });
	if (player !== null) await comeIn(player);
	const start = player === null ? 'static/present' : await nextStep(player) ?? 'game';
	res.page('layout', {
		...await toolbar(player),
		start,
		template: START_PAGES[start],
		drinks: player === null ? [] : await drinksOf(player.id),
		games: releasedGames,
		prototypes,
		waiting: player === null ? {} : await waitingPlayers(player.id),
		refused: req.query.text('login') === 'refused',
	});
}
export async function head(req, res) { res.page('head', await toolbar(await currentPlayer(req))); }
export const presentation = page => (req, res) => res.page(`static/${page}`);
export async function news(req, res) { res.page('news/list', { articles: await latestNews() }); }

function helpGame(section) {
	const game = GAMES.get(Number(/^game\/(\d+)$/.exec(section)?.[1]));
	return game?.released ? game : null;
}
/** Le cadre, qui demande ensuite la partie nommée par l'adresse, comme help?section=faq */
export function help(req, res) {
	const section = req.query.text('section');
	res.page('help/index', {
		section: HELP_SECTIONS.includes(section) || helpGame(section) ? section : 'firstSteps',
		games: releasedGames,
	});
}
export function helpSection(req, res) {
	const section = req.params.game ? `game/${req.params.game}` : req.params.section;
	const game = helpGame(section);
	found(game ?? HELP_SECTIONS.includes(section));
	res.page('help/section', { section, game });
}

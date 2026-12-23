import { GAMES } from '../../game/games.mjs';
import { findPurse } from '../../game/purses.mjs';
import { closure } from '../../game/settings.mjs';
import { isAdministrator, logEntries, logPages } from '../../game/staff.mjs';
import { activity, popularity, serverState, totals } from '../../game/statistics.mjs';
import { showPanel } from './panel.mjs';

export async function show(req, res) {
	// Les modérateurs n'ont qu'une page.
	if (!isAdministrator(req.player)) return res.load('admin/moderation');
	await showPanel(req, res, 'dashboard', {
		totals: await totals(),
		activity: await activity(),
		popularity: (await popularity()).map(({ gameId, total }) => ({ game: GAMES.get(gameId), total })),
		server: await serverState(),
		purse: await findPurse(req.player.id),
		closure: closure(),
	});
}
export async function log(req, res) {
	const pages = await logPages(), page = req.query.page(pages);
	await showPanel(req, res, 'journal', { entries: await logEntries(page), page, pages });
}

// Ce que partagent les pages de l'administration.
import { countReports } from '../../game/staff.mjs';

/** `notes` : `done`, ce qui vient d'être fait, ou `error`, la raison de l'échec. */
export async function showPanel(req, res, page, context, { done = null, error = null } = {}) {
	res.page(`admin/${page}`, { ...context, staff: req.player, waiting: await countReports(), done, error });
}
/** Une recherche arrive par le formulaire, et ses autres pages par des liens. */
export const inputOf = req => req.method === 'POST' ? req.form : req.query;

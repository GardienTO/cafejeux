// Table nommée par l'adresse, si le joueur a le droit demandé.
import { allowed, found } from '../core/http.mjs';
import { findMember, findTable } from '../game/tables.mjs';

/** Null aussi pour qui n'est pas encore accepté. */
export async function memberOf(table, player) {
	const member = await findMember(table.id, player.id);
	return member?.isPending === false ? member : null;
}
/** `right` : null pour tous, « member », « owner », ou un droit de RIGHTS dans game/tables.mjs. */
export async function tableOf(req, right = null) {
	const table = found(await findTable(req.params.id));
	if (right === 'owner') allowed(table.ownerId === req.player.id);
	else if (right !== null) allowed(table.allows(await memberOf(table, req.player), right === 'member' ? null : right));
	return table;
}

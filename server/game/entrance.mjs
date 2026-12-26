// Fait entrer quelqu'un d'identifié ; la première fois, crée son compte et remercie son parrain.
import { notify } from './messages.mjs';
import { findPlayer, recordSignIn } from './players.mjs';

export async function signIn(session, { id, name, forumToken = null }) {
	const isNew = await findPlayer(id) === null;
	await recordSignIn(id, name, session.get('sponsor'));
	const { sponsorId } = await findPlayer(id);
	if (isNew && sponsorId !== null) await notify('sponsored', sponsorId, id);
	await session.renew({ playerId: id, forumToken });
}

// Seule page de l'administration ouverte aux modérateurs : ils n'y voient que ce qui est public ou leur a été signalé.
import { HOUR, now } from '../../core/clock.mjs';
import { found } from '../../core/http.mjs';
import { deleteChatMessage, findChatMessage, latestChat } from '../../game/chat.mjs';
import { deletePost, findPost, findThread, latestPosts } from '../../game/forums.mjs';
import { findByNumber, findPlayer, findPlayers, saveMute } from '../../game/players.mjs';
import { closeReport as saveClosed, isAdministrator, isModerator, log, logPostDeletion, waitingReports } from '../../game/staff.mjs';
import { browsePlayers } from '../../game/statistics.mjs';
import { showPanel } from './panel.mjs';

const MESSAGES_SHOWN = 30;

export async function show(req, res, notes) {
	const reports = await waitingReports(), posts = await latestPosts(MESSAGES_SHOWN);
	const messages = isAdministrator(req.player) ? await latestChat(MESSAGES_SHOWN) : [];
	await showPanel(req, res, 'moderation', {
		reports,
		posts,
		messages,
		players: await findPlayers([
			...reports.flatMap(report => [report.reporterId, report.authorId]),
			...posts.map(post => post.authorId),
			...messages.map(message => message.playerId),
		]),
		muted: await browsePlayers('', 'muted', 'name', 1),
	}, notes);
}
export async function closeReport(req, res) {
	const { id } = req.params;
	if (!await saveClosed(id)) return show(req, res, { error: "Quelqu'un d'autre s'est déjà occupé de ce signalement." });
	await log(req.player, `a classé le signalement n° ${id}`);
	await show(req, res, { done: 'Le signalement est classé.' });
}
export async function removePost(req, res) {
	const post = await findPost(req.params.id);
	// Les forums des tables ne sont pas publics.
	if (!post || !(await findThread(post.threadId, req.player.id))?.forum) return show(req, res, { error: "Ce message n'existe plus." });
	if (post.etwinId !== null) return show(req, res, { error: "Ce message se supprime sur le forum d'Eternaltwin." });
	await deletePost(post);
	await logPostDeletion(req.player, post, await findPlayer(post.authorId));
	await show(req, res, { done: 'Le message est supprimé.' });
}
export async function removeChatMessage(req, res) {
	const message = await findChatMessage(req.params.id);
	if (!message) return show(req, res, { error: "Ce message n'existe plus." });
	await deleteChatMessage(message.id);
	await log(req.player, `a supprimé un message d'un chat : ${message.content}`, await findPlayer(message.playerId));
	await show(req, res, { done: 'Le message est supprimé.' });
}
export async function mute(req, res) {
	const player = found(await findByNumber(req.params.number)), hours = req.form.integer('hours');
	if (isModerator(player)) return show(req, res, { error: 'Impossible : ce joueur est modérateur.' });
	await saveMute(player.id, hours === 0 ? 0 : now() + hours * HOUR);
	await log(req.player, hours === 0 ? 'a rendu la parole' : `a retiré la parole pour ${hours} heure(s)`, player);
	await show(req, res, {
		done: hours === 0 ? `${player.displayName} peut de nouveau écrire.` : `${player.displayName} ne peut plus écrire pendant ${hours} heure(s).`,
	});
}

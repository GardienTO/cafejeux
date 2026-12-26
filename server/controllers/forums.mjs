// Forums publics.
import { now } from '../core/clock.mjs';
import { HttpError, found } from '../core/http.mjs';
import { keepInks, lengthOf } from '../core/text.mjs';
import {
	EtwinForumError, createRemoteThread, refreshForum, refreshForums, refreshThread, replyRemotely, threadAddress,
} from '../game/etwin-forum.mjs';
import {
	MAX_TITLE, bookmark as saveBookmark, bookmarkedThreads, createThread, deletePost, findForum, findPost, findThread, markAllRead,
	markThreadRead, openForums, pageAfter, postPages, postsOf, reply as saveReply, saveLocked, savePinned, searchThreads, threadPages, threadsOf,
	unreadForums,
} from '../game/forums.mjs';
import { findPlayer, findPlayers } from '../game/players.mjs';
import { inksOf } from '../game/shop.mjs';
import { canReport, isModerator, log, logPostDeletion, report as sendReport } from '../game/staff.mjs';

const MIN_TITLE = 3, MIN_LENGTH = 2, MAX_LENGTH = 10_000, MAX_RESULTS = 50;
const REFUSALS = {
	400: "Eternaltwin n'a pas accepté ce message : il est peut-être trop long.",
	401: 'Eternaltwin ne reconnaît plus votre connexion : gardez une copie de votre message, puis reconnectez-vous.',
	403: 'Eternaltwin refuse ce message : le sujet est peut-être fermé, ou votre compte ne peut plus écrire sur le forum.',
	404: "Ce sujet n'existe plus sur le forum d'Eternaltwin.",
};
const ACTIONS = {
	pin: [savePinned, true, 'a mis en post-it'],
	unpin: [savePinned, false, 'a retiré des post-it'],
	lock: [saveLocked, true, 'a fermé'],
	unlock: [saveLocked, false, 'a rouvert'],
};

async function find(id, player) {
	const thread = await findThread(id, player.id);
	found(thread?.forum);
	return thread;
}
const authorsOf = threads => findPlayers(threads.flatMap(thread => [thread.authorId, thread.lastAuthorId]));
function checkModerator(player) {
	if (!isModerator(player)) throw new HttpError(404);
}

export async function index(req, res) {
	await refreshForums();
	res.page('forum/index', { forums: openForums(), unread: await unreadForums(req.player.id) });
}
export async function readAll(req, res) {
	await markAllRead(req.player.id);
	res.load('forum');
}
export async function list(req, res) {
	const forum = found(findForum(req.params.forum));
	await refreshForum(forum);
	const pages = await threadPages(forum.id), page = req.query.page(pages);
	const threads = await threadsOf(forum.id, req.player.id, page);
	res.page('forum/list', { forum, threads, players: await authorsOf(threads), page, pages });
}
export async function bookmarks(req, res) {
	const threads = await bookmarkedThreads(req.player.id);
	res.page('forum/bookmarks', { threads, players: await authorsOf(threads) });
}
export async function search(req, res) {
	const text = req.form.text('search'), forum = findForum(req.form.integer('themeId'));
	const threads = await searchThreads(text, forum?.id ?? null, req.player.id, MAX_RESULTS);
	res.page('forum/search', { search: text, forum_id: forum?.id ?? null, forums: openForums(), threads, players: await authorsOf(threads) });
}

/** Sans numéro de page, ouvre celle du premier message pas encore lu. */
export async function show(req, res) {
	const { player, query } = req;
	let thread = await find(req.params.id, player);
	if (thread.etwinId !== null) {
		await refreshThread(thread.etwinId);
		thread = await find(thread.id, player);
	}
	const pages = await postPages(thread.id);
	const page = query.has('page') ? query.page(pages) : await pageAfter(thread.id, thread.lastReadId);
	const posts = await postsOf(thread.id, page);
	if (posts.length) await markThreadRead(thread.id, player.id, posts.at(-1).id);
	res.page('forum/thread', {
		thread, posts, players: await findPlayers(posts.map(post => post.authorId)), player, page, pages, can_report: await canReport(),
		etwin_address: thread.etwinId && threadAddress(thread.etwinId),
	});
}

/** Comme sur le site d'origine, le premier bouton ne fait que montrer l'aspect du message. */
async function readEditor({ method, form, player }) {
	const inks = await inksOf(player.id), content = keepInks(form.text('content', MAX_LENGTH), inks);
	const isSent = method === 'POST', contentError = isSent && lengthOf(content) < MIN_LENGTH;
	return {
		player,
		content,
		contentError,
		preview: isSent && !contentError ? { id: 0, threadId: 0, authorId: player.id, content, postedAt: now() } : null,
		inks,
		can_report: false,
	};
}
async function sendRemotely(session, send) {
	try {
		return { id: await send(session.get('forumToken')), refusal: null };
	} catch (error) {
		if (!(error instanceof EtwinForumError)) throw error;
		if (error.status === 401) await session.save({ forumToken: null });
		return { id: null, refusal: REFUSALS[error.status] ?? "Le forum d'Eternaltwin ne répond pas : réessayez dans un instant." };
	}
}
const mustConnect = (req, isRemote) => isRemote && req.session.get('forumToken') === null;

export async function create(req, res) {
	const forum = found(findForum(req.params.forum)), address = `forum/${forum.id}`;
	if (mustConnect(req, forum.section !== null)) return res.page('forum/connect', { address });
	const title = req.form.text('title', MAX_TITLE);
	const editor = await readEditor(req), titleError = req.method === 'POST' && lengthOf(title) < MIN_TITLE;
	let refusal = null;
	if (req.form.has('submit') && !titleError && !editor.contentError) {
		let id;
		if (forum.section === null) id = await createThread(forum.id, req.player.id, title, editor.content);
		else ({ id, refusal } = await sendRemotely(req.session, token => createRemoteThread(forum, token, req.player.id, title, editor.content)));
		if (refusal === null) return res.load(id === null ? address : `forum/thread/${id}`);
	}
	res.page('forum/new', { refusal, forum, title, titleError, max_title: MAX_TITLE, ...editor });
}
export async function reply(req, res) {
	const thread = await find(req.params.id, req.player), address = `forum/thread/${thread.id}`;
	const isRemote = thread.etwinId !== null;
	if (thread.isLocked && (isRemote || !isModerator(req.player))) return res.load(address);
	if (mustConnect(req, isRemote)) return res.page('forum/connect', { address });
	const editor = await readEditor(req);
	let refusal = null;
	if (req.form.has('submit') && !editor.contentError) {
		if (!isRemote) await saveReply(thread.id, req.player.id, editor.content);
		else ({ refusal } = await sendRemotely(req.session, token => replyRemotely(thread.etwinId, token, req.player.id, editor.content)));
		if (refusal === null) return res.load(`${address}?page=${await postPages(thread.id)}`);
	}
	res.page('forum/reply', { refusal, thread, ...editor });
}
export const bookmark = value => async (req, res) => {
	const thread = await find(req.params.id, req.player);
	await saveBookmark(thread.id, req.player.id, value);
	res.page('forum/buttons', { thread: await find(thread.id, req.player), player: req.player });
};

/** Un sujet d'Eternaltwin se modère là-bas. */
async function findModerated(id, player) {
	checkModerator(player);
	const thread = await find(id, player);
	found(thread.etwinId === null);
	return thread;
}
export const moderate = action => async (req, res) => {
	const thread = await findModerated(req.params.id, req.player), [save, value, summary] = ACTIONS[action];
	await save(thread.id, value);
	await log(req.player, `${summary} le sujet « ${thread.title} »`, await findPlayer(thread.authorId));
	res.load(`forum/thread/${thread.id}`);
};
export async function removePost(req, res) {
	checkModerator(req.player);
	const post = found(await findPost(req.params.id)), thread = await findModerated(post.threadId, req.player);
	await deletePost(post);
	await logPostDeletion(req.player, post, await findPlayer(post.authorId));
	res.load(await findThread(thread.id, req.player.id) ? `forum/thread/${thread.id}` : `forum/${thread.forum.id}`);
}
export async function reportPost(req, res) {
	const post = found(await findPost(req.params.id)), thread = await find(post.threadId, req.player);
	await sendReport(req.player, found(await findPlayer(post.authorId)), `post ${post.id}`, `Forum, sujet « ${thread.title} »`, post.content);
	res.alert('Merci : les modérateurs ont été prévenus.');
}

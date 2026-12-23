// Forums publics.
import { now } from '../core/clock.mjs';
import { HttpError, found } from '../core/http.mjs';
import { keepInks, lengthOf } from '../core/text.mjs';
import {
	FORUMS, MAX_TITLE, bookmark as saveBookmark, bookmarkedThreads, createThread, deletePost, findPost, findThread, markAllRead, markThreadRead,
	pageAfter, postPages, postsOf, reply as saveReply, saveLocked, savePinned, searchThreads, threadPages, threadsOf, unreadForums,
} from '../game/forums.mjs';
import { findPlayer, findPlayers } from '../game/players.mjs';
import { inksOf } from '../game/shop.mjs';
import { canReport, isModerator, log, logPostDeletion, report as sendReport } from '../game/staff.mjs';

const MIN_TITLE = 3, MIN_LENGTH = 2, MAX_LENGTH = 10_000, MAX_RESULTS = 50;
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

export async function index(req, res) { res.page('forum/index', { forums: [...FORUMS.values()], unread: await unreadForums(req.player.id) }); }
export async function readAll(req, res) {
	await markAllRead(req.player.id);
	res.load('forum');
}
export async function list(req, res) {
	const forum = found(FORUMS.get(req.params.forum));
	const pages = await threadPages(forum.id), page = req.query.page(pages);
	const threads = await threadsOf(forum.id, req.player.id, page);
	res.page('forum/list', { forum, threads, players: await authorsOf(threads), page, pages });
}
export async function bookmarks(req, res) {
	const threads = await bookmarkedThreads(req.player.id);
	res.page('forum/bookmarks', { threads, players: await authorsOf(threads) });
}
export async function search(req, res) {
	const text = req.form.text('search'), forum = FORUMS.get(req.form.integer('themeId')) ?? null;
	const threads = await searchThreads(text, forum?.id ?? null, req.player.id, MAX_RESULTS);
	res.page('forum/search', { search: text, forum_id: forum?.id ?? null, forums: [...FORUMS.values()], threads, players: await authorsOf(threads) });
}

/** Sans numéro de page, ouvre celle du premier message pas encore lu. */
export async function show(req, res) {
	const { player, query } = req;
	const thread = await find(req.params.id, player);
	const pages = await postPages(thread.id);
	const page = query.has('page') ? query.page(pages) : await pageAfter(thread.id, thread.lastReadId);
	const posts = await postsOf(thread.id, page);
	if (posts.length) await markThreadRead(thread.id, player.id, posts.at(-1).id);
	res.page('forum/thread', {
		thread, posts, players: await findPlayers(posts.map(post => post.authorId)), player, page, pages, can_report: await canReport(),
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
export async function create(req, res) {
	const forum = found(FORUMS.get(req.params.forum)), title = req.form.text('title', MAX_TITLE);
	const editor = await readEditor(req), titleError = req.method === 'POST' && lengthOf(title) < MIN_TITLE;
	if (req.form.has('submit') && !titleError && !editor.contentError) {
		return res.load(`forum/thread/${await createThread(forum.id, req.player.id, title, editor.content)}`);
	}
	res.page('forum/new', { forum, title, titleError, max_title: MAX_TITLE, ...editor });
}
export async function reply(req, res) {
	const thread = await find(req.params.id, req.player), address = `forum/thread/${thread.id}`;
	if (thread.isLocked && !isModerator(req.player)) return res.load(address);
	const editor = await readEditor(req);
	if (req.form.has('submit') && !editor.contentError) {
		await saveReply(thread.id, req.player.id, editor.content);
		return res.load(`${address}?page=${await postPages(thread.id)}`);
	}
	res.page('forum/reply', { thread, ...editor });
}
export const bookmark = value => async (req, res) => {
	const thread = await find(req.params.id, req.player);
	await saveBookmark(thread.id, req.player.id, value);
	res.page('forum/buttons', { thread: await find(thread.id, req.player), player: req.player });
};

export const moderate = action => async (req, res) => {
	const thread = await find(req.params.id, req.player), [save, value, summary] = ACTIONS[action];
	checkModerator(req.player);
	await save(thread.id, value);
	await log(req.player, `${summary} le sujet « ${thread.title} »`, await findPlayer(thread.authorId));
	res.load(`forum/thread/${thread.id}`);
};
export async function removePost(req, res) {
	checkModerator(req.player);
	const post = found(await findPost(req.params.id)), thread = await find(post.threadId, req.player);
	await deletePost(post);
	await logPostDeletion(req.player, post, await findPlayer(post.authorId));
	res.load(await findThread(thread.id, req.player.id) ? `forum/thread/${thread.id}` : `forum/${thread.forum.id}`);
}
export async function reportPost(req, res) {
	const post = found(await findPost(req.params.id)), thread = await find(post.threadId, req.player);
	await sendReport(req.player, await findPlayer(post.authorId), `post ${post.id}`, `Forum, sujet « ${thread.title} »`, post.content);
	res.alert('Merci : les modérateurs ont été prévenus.');
}

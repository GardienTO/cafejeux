// Forum relié à celui d'Eternaltwin (CAFEJEUX_ETWIN_FORUM) : copie de ses sujets, et messages envoyés au nom des joueurs.
import { config } from '../config.mjs';
import { now } from '../core/clock.mjs';
import * as db from '../core/db.mjs';
import { cutAt } from '../core/text.mjs';
import { FORUMS, markThreadRead } from './forums.mjs';
import { fromHtml, toMarktwin } from './marktwin.mjs';
import { findPlayers } from './players.mjs';

const TIMEOUT = 8_000;
const SECTION_AGE = 20_000, THREAD_AGE = 10_000;
/** Ensuite, la page montre la dernière copie. */
const MAX_WAIT = 500;
const THREADS_PER_REQUEST = 50, POSTS_PER_REQUEST = 100, MAX_THREADS = 1_000, MAX_POSTS = 5_000;
const MAX_TITLE = 80, MAX_NAME = 64;
const STAFF = 'Modération';

export class EtwinForumError extends Error {
	/** `status` : 0 quand Eternaltwin ne répond pas. */
	constructor(status) {
		super(`Forum d'Eternaltwin : réponse ${status}`);
		this.status = status;
	}
}
/** Les tests remplacent cette fonction. */
export const remote = {
	async ask(path, { token = null, body } = {}) {
		let response;
		try {
			response = await fetch(`${config.eternaltwin.api}/api/v1/forum/${path}`, {
				method: body ? 'POST' : 'GET',
				signal: AbortSignal.timeout(TIMEOUT),
				redirect: 'error',
				headers: {
					Accept: 'application/json', ...(token && { Authorization: `Bearer ${token}` }), ...(body && { 'Content-Type': 'application/json' }),
				},
				body: body && JSON.stringify(body),
			});
		} catch { throw new EtwinForumError(0); }
		if (!response.ok) throw new EtwinForumError(response.status);
		return response.json().catch(() => { throw new EtwinForumError(502); });
	},
};

export const threadAddress = etwinId => `${config.eternaltwin.uri}/forum/threads/${etwinId}`;
const forumOf = ({ key, id }) => [...FORUMS.values()].find(({ section }) => section !== null && (section === key || section === id)) ?? null;

async function readAll(path, list, perPage, max) {
	const items = [];
	for (;;) {
		const answer = await remote.ask(`${path}?offset=${items.length}&limit=${perPage}`);
		items.push(...answer[list].items);
		if (answer[list].items.length === 0 || items.length >= Math.min(max, answer[list].count)) return { answer, items };
	}
}
const forget = etwinIds => db.run('DELETE FROM forum_thread WHERE etwin_id = ANY(:etwinIds)', { etwinIds });
const stateOf = (count, lastPost) => `${count} ${lastPost?.id ?? ''}`;

/** `revision` null : message retiré par la modération. */
function readPost({ id, ctime, author, revisions }) {
	const revision = revisions.last ?? revisions.items?.at(-1), user = author.type === 'UserForumActor' ? author.user : null;
	return {
		etwinId: id,
		postedAt: Date.parse(ctime),
		userId: user?.id ?? null,
		authorName: cutAt(user?.display_name.current.value ?? STAFF, MAX_NAME),
		revision: revision?.id ?? null,
		html: revision?.content?.html ?? null,
	};
}
/** `own` : message que ce site vient d'envoyer, { id, content }. */
async function savePosts(threadId, posts, players, own) {
	const known = new Map((await db.shapes(
		'SELECT id, etwin_id, etwin_revision, author_id FROM forum_post WHERE thread_id = :threadId', { threadId },
	)).map(post => [post.etwinId, post]));
	for (const { etwinId, postedAt, userId, authorName, revision, html } of posts) {
		const post = known.get(etwinId), isOwn = own?.id === etwinId, authorId = players[userId]?.id ?? null;
		known.delete(etwinId);
		if (post && !isOwn && post.etwinRevision === revision) {
			if (post.authorId !== authorId) await db.run('UPDATE forum_post SET author_id = :authorId WHERE id = :id', { id: post.id, authorId });
			continue;
		}
		await db.run(
			`INSERT INTO forum_post (id, thread_id, author_id, author_name, content, posted_at, etwin_id, etwin_revision)
			 VALUES (:id, :threadId, :authorId, :authorName, :content, :postedAt, :etwinId, :revision)
			 ON CONFLICT (etwin_id) DO UPDATE SET thread_id = excluded.thread_id, content = excluded.content, etwin_revision = excluded.etwin_revision`,
			{
				id: post?.id ?? await db.next('post'), threadId, authorId, authorName, content: isOwn ? own.content : fromHtml(html), postedAt,
				etwinId, revision,
			},
		);
	}
	const gone = [...known.values()].map(({ id }) => id);
	if (gone.length) await db.run('DELETE FROM forum_post WHERE id = ANY(:gone)', { gone });
}
async function copyThread(etwinId, own = null) {
	let thread, items;
	try {
		({ answer: thread, items } = await readAll(`threads/${etwinId}`, 'posts', POSTS_PER_REQUEST, MAX_POSTS));
	} catch (error) {
		if (error.status !== 404) throw error;
		return forget([etwinId]);
	}
	const forum = forumOf(thread.section), posts = items.map(readPost).filter(({ html }) => html !== null);
	if (forum === null || posts.length === 0) return forget([etwinId]);
	await db.transaction(async () => {
		const players = await findPlayers(posts.map(({ userId }) => userId)), [{ userId, authorName }] = posts;
		const id = await db.value(
			`INSERT INTO forum_thread (id, forum_id, author_id, author_name, title, is_pinned, is_locked, etwin_id, etwin_state)
			 VALUES (:id, :forumId, :authorId, :authorName, :title, :isPinned, :isLocked, :etwinId, :state)
			 ON CONFLICT (etwin_id) DO UPDATE SET forum_id = excluded.forum_id, author_id = excluded.author_id, title = excluded.title,
			   is_pinned = excluded.is_pinned, is_locked = excluded.is_locked, etwin_state = excluded.etwin_state RETURNING id`,
			{
				id: await db.value('SELECT id FROM forum_thread WHERE etwin_id = :etwinId', { etwinId }) ?? await db.next('thread'),
				forumId: forum.id, authorId: players[userId]?.id ?? null, authorName, title: cutAt(thread.title, MAX_TITLE),
				isPinned: thread.is_pinned, isLocked: thread.is_locked, etwinId, state: stateOf(thread.posts.count, items.at(-1)),
			},
		);
		await savePosts(id, posts, players, own);
	});
}
async function copySection(forum) {
	const { answer, items } = await readAll(`sections/${forum.section}`, 'threads', THREADS_PER_REQUEST, MAX_THREADS);
	const known = new Map((await db.shapes(
		'SELECT etwin_id, etwin_state, title, is_pinned, is_locked FROM forum_thread WHERE forum_id = :id AND etwin_id IS NOT NULL', forum,
	)).map(thread => [thread.etwinId, thread]));
	const changed = items.filter(({ id, title, is_pinned: isPinned, is_locked: isLocked, posts, last_post: lastPost }) => {
		const thread = known.get(id);
		known.delete(id);
		return !thread || thread.etwinState !== stateOf(posts.count, lastPost) || thread.title !== cutAt(title, MAX_TITLE)
			|| thread.isPinned !== isPinned || thread.isLocked !== isLocked;
	});
	if (items.length >= answer.threads.count) await forget([...known.keys()]);
	// Les plus anciens d'abord, pour numéroter les messages dans l'ordre.
	for (const { id } of changed.reverse()) await queue(id, () => copyThread(id));
}

/** Une seule copie à la fois du même sujet ou de la même section. */
const queues = new Map(), copiedAt = new Map();
function queue(key, copy) {
	const job = (queues.get(key) ?? Promise.resolve()).catch(() => {}).then(copy).then(() => { copiedAt.set(key, now()); });
	queues.set(key, job);
	const clean = () => { if (queues.get(key) === job) queues.delete(key); };
	job.then(clean, clean);
	return job;
}
async function refresh(key, maxAge, copy) {
	if (now() - (copiedAt.get(key) ?? 0) < maxAge) return;
	const job = (queues.get(key) ?? queue(key, copy)).catch(error => {
		copiedAt.set(key, now());
		console.error(error.message);
	});
	await Promise.race([job, new Promise(resolve => { setTimeout(resolve, MAX_WAIT).unref(); })]);
}
export const refreshThread = etwinId => refresh(etwinId, THREAD_AGE, () => copyThread(etwinId));
export const refreshForum = async forum => { if (forum.section !== null) await refresh(forum.section, SECTION_AGE, () => copySection(forum)); };
export const refreshForums = () => Promise.all([...FORUMS.values()].map(refreshForum));
/** Pour les tests. */
export const expireCopies = () => copiedAt.clear();

/** Rend le numéro du sujet, ou null si la copie échoue : le message, lui, est déjà parti. */
async function copyOwn(etwinId, post, content, authorId) {
	await queue(etwinId, () => copyThread(etwinId, { id: post.id, content })).catch(error => console.error(error));
	const copy = await db.shaped('SELECT id, thread_id FROM forum_post WHERE etwin_id = :id', { id: post.id });
	if (copy === null) return null;
	await markThreadRead(copy.threadId, authorId, copy.id);
	return copy.threadId;
}
export async function createRemoteThread(forum, token, authorId, title, content) {
	const thread = await remote.ask(`sections/${forum.section}`, { token, body: { title, body: toMarktwin(content) } });
	return copyOwn(thread.id, thread.posts.items[0], content, authorId);
}
export async function replyRemotely(etwinId, token, authorId, content) {
	const post = await remote.ask(`threads/${etwinId}`, { token, body: { body: toMarktwin(content) } });
	return copyOwn(etwinId, post, content, authorId);
}

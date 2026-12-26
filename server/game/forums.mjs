// Forums publics, et forum privé de chaque table, qui est un seul sujet.
import { config } from '../config.mjs';
import * as db from '../core/db.mjs';
import { lengthOf } from '../core/text.mjs';
import { now } from '../core/clock.mjs';

/** Avec les numéros du site d'origine. `section` : celle du forum d'Eternaltwin qui remplace ce forum, ou null. */
export const FORUMS = new Map([
	{
		id: 5, title: 'Le Café Jeux', icon: 'large_chat.gif', description: "Bienvenue sur l'espace de discussions de la communauté du Café Jeux !",
		get section() { return config.forumSections[0] ?? null; },
	},
	{
		id: 2, title: 'Les tables', icon: 'large_table.gif', description: 'Présentez vos tables ici et organisez vos événements !',
		get section() { return config.forumSections[1] ?? null; },
	},
].map(forum => [forum.id, forum]));
export const isLinked = () => config.forumSections.length > 0;
/** Une fois le site relié à Eternaltwin, un forum sans section n'existe plus. */
export const openForums = () => [...FORUMS.values()].filter(({ section }) => section !== null || !isLinked());
export const findForum = id => openForums().find(forum => forum.id === id) ?? null;
export const MAX_TITLE = 34;
const POSTS_PER_PAGE = 15, THREADS_PER_PAGE = 20;
const MAX_TERMS = 8, MIN_TERM_LENGTH = 2;

export const findPost = id => db.shaped('SELECT * FROM forum_post WHERE id = :id', { id });
export const postsOf = (threadId, page, isLatestFirst = false) => db.shapes(
	`SELECT * FROM forum_post WHERE thread_id = :threadId ORDER BY id ${isLatestFirst ? 'DESC' : 'ASC'} LIMIT :limit OFFSET :first`,
	{ threadId, limit: POSTS_PER_PAGE, first: (page - 1) * POSTS_PER_PAGE },
);
export const latestPosts = limit => db.shapes(
	`SELECT forum_post.* FROM forum_post JOIN forum_thread ON forum_thread.id = forum_post.thread_id
	 WHERE forum_thread.forum_id IS NOT NULL ORDER BY forum_post.id DESC LIMIT :limit`, { limit },
);
export const postPages = async threadId => db.pages(
	await db.count('SELECT COUNT(*) FROM forum_post WHERE thread_id = :threadId', { threadId }), POSTS_PER_PAGE,
);
/** Page du premier message après `postId`, ou la dernière. */
export async function pageAfter(threadId, postId) {
	const older = await db.count('SELECT COUNT(*) FROM forum_post WHERE thread_id = :threadId AND id <= :postId', { threadId, postId });
	return Math.min(Math.floor(older / POSTS_PER_PAGE) + 1, await postPages(threadId));
}
export const countPostsAfter = (threadId, postId) => db.count(
	'SELECT COUNT(*) FROM forum_post WHERE thread_id = :threadId AND id > :postId', { threadId, postId },
);

/** `forum` est null pour le forum d'une table. `lastReadId` : dernier message vu par le joueur, 0 s'il n'a jamais ouvert le sujet. */
const select = async (condition, readerId, values = {}) => (await db.shapes(
	`SELECT thread.*, summary.post_count, summary.last_post_id, last_post.author_id AS last_author_id, last_post.author_name AS last_author_name,
	   last_post.posted_at AS last_post_at, COALESCE(reading.last_post_id, 0) AS last_read_id,
	   COALESCE(reading.is_bookmarked, false) AS is_bookmarked
	 FROM forum_thread AS thread
	 JOIN (SELECT thread_id, COUNT(*) AS post_count, MAX(id) AS last_post_id FROM forum_post GROUP BY thread_id) AS summary
	   ON summary.thread_id = thread.id
	 JOIN forum_post AS last_post ON last_post.id = summary.last_post_id
	 LEFT JOIN forum_reading AS reading ON reading.thread_id = thread.id AND reading.player_id = :readerId ${condition}`,
	{ ...values, readerId },
)).map(({ forumId, ...thread }) => ({
	...thread, forum: FORUMS.get(forumId) ?? null, isRead: thread.lastReadId >= thread.lastPostId,
}));

export const findThread = async (id, readerId) => (await select('WHERE thread.id = :id', readerId, { id }))[0] ?? null;
/** Null tant que personne n'a écrit dans le forum de la table. */
export const threadOfTable = async (tableId, readerId) => (
	(await select('WHERE thread.table_id = :tableId', readerId, { tableId }))[0] ?? null
);
/** Les sujets épinglés, puis les plus récents. */
export const threadsOf = (forumId, readerId, page) => select(
	'WHERE thread.forum_id = :forumId ORDER BY thread.is_pinned DESC, summary.last_post_id DESC LIMIT :limit OFFSET :first',
	readerId, { forumId, limit: THREADS_PER_PAGE, first: (page - 1) * THREADS_PER_PAGE },
);
export const threadPages = async forumId => db.pages(
	await db.count('SELECT COUNT(*) FROM forum_thread WHERE forum_id = :forumId', { forumId }), THREADS_PER_PAGE,
);
export const bookmarkedThreads = readerId => select('WHERE reading.is_bookmarked ORDER BY summary.last_post_id DESC', readerId);

/**
 * `sucres jeux` trouve l'un ou l'autre mot, `+sucres +jeux` les deux, `sucres -jeux` le premier sans le second, et `"j'en ai plein"`
 * une phrase entière. Des mots à éviter ne font pas une recherche.
 */
export function parseSearch(text) {
	const terms = { any: [], all: [], none: [] };
	const found = [...text.toLowerCase().matchAll(/([+-]?)(?:"([^"]+)"|([^\s"]+))/gu)].slice(0, MAX_TERMS);
	for (const [, sign, phrase, word] of found) {
		const term = (word ?? phrase).trim();
		if (lengthOf(term) >= MIN_TERM_LENGTH) terms[{ '+': 'all', '-': 'none' }[sign] ?? 'any'].push(term);
	}
	return terms;
}
export async function searchThreads(text, forumId, readerId, limit) {
	const { any, all, none } = parseSearch(text);
	if (any.length + all.length === 0) return [];
	const values = {};
	const contains = term => {
		const name = `term${Object.keys(values).length}`;
		values[name] = `%${db.like(term)}%`;
		return `LOWER(thread.title || ' ' || post.content) LIKE :${name} ESCAPE '!'`;
	};
	const conditions = all.map(contains);
	if (all.length === 0) conditions.push(`(${any.map(contains).join(' OR ')})`);
	conditions.push(...none.map(term => `NOT ${contains(term)}`));
	return select(
		`WHERE thread.id IN (
		   SELECT post.thread_id FROM forum_post AS post JOIN forum_thread AS thread ON thread.id = post.thread_id
		   WHERE thread.forum_id IS NOT NULL AND ${conditions.join(' AND ')}
		 ) AND (:forumId::int IS NULL OR thread.forum_id = :forumId) ORDER BY summary.last_post_id DESC LIMIT :limit`,
		readerId, { ...values, forumId, limit },
	);
}
/** Ids des forums qui ont du nouveau pour le joueur. */
export const unreadForums = readerId => db.column(
	`SELECT DISTINCT thread.forum_id FROM forum_thread AS thread
	 JOIN (SELECT thread_id, MAX(id) AS last_post_id FROM forum_post GROUP BY thread_id) AS summary ON summary.thread_id = thread.id
	 LEFT JOIN forum_reading AS reading ON reading.thread_id = thread.id AND reading.player_id = :readerId
	 WHERE thread.forum_id IS NOT NULL AND COALESCE(reading.last_post_id, 0) < summary.last_post_id`, { readerId },
);

export const markThreadRead = (id, readerId, postId) => db.run(
	`INSERT INTO forum_reading (player_id, thread_id, last_post_id) VALUES (:readerId, :id, :postId)
	 ON CONFLICT (player_id, thread_id) DO UPDATE SET last_post_id = excluded.last_post_id
	 WHERE excluded.last_post_id > forum_reading.last_post_id`, { id, readerId, postId },
);
export const markAllRead = readerId => db.run(
	`INSERT INTO forum_reading (player_id, thread_id, last_post_id)
	 SELECT :readerId, post.thread_id, MAX(post.id) FROM forum_post AS post JOIN forum_thread AS thread ON thread.id = post.thread_id
	 WHERE thread.forum_id IS NOT NULL GROUP BY post.thread_id
	 ON CONFLICT (player_id, thread_id) DO UPDATE SET last_post_id = excluded.last_post_id`, { readerId },
);
export const bookmark = (id, readerId, value) => db.run(
	`INSERT INTO forum_reading (player_id, thread_id, is_bookmarked) VALUES (:readerId, :id, :value)
	 ON CONFLICT (player_id, thread_id) DO UPDATE SET is_bookmarked = excluded.is_bookmarked`, { id, readerId, value },
);
export const savePinned = (id, value) => db.run('UPDATE forum_thread SET is_pinned = :value WHERE id = :id', { id, value });
export const saveLocked = (id, value) => db.run('UPDATE forum_thread SET is_locked = :value WHERE id = :id', { id, value });

async function insertThread(forumId, tableId, authorId, title) {
	const id = await db.next('thread');
	await db.run(
		'INSERT INTO forum_thread (id, forum_id, table_id, author_id, title) VALUES (:id, :forumId, :tableId, :authorId, :title)',
		{ id, forumId, tableId, authorId, title },
	);
	return id;
}
/** L'auteur a forcément vu son message, et ceux d'avant. */
export async function reply(threadId, authorId, content) {
	const id = await db.next('post');
	await db.run(
		'INSERT INTO forum_post (id, thread_id, author_id, content, posted_at) VALUES (:id, :threadId, :authorId, :content, :now)',
		{ id, threadId, authorId, content, now: now() },
	);
	await markThreadRead(threadId, authorId, id);
}
export const createThread = (forumId, authorId, title, content) => db.transaction(async () => {
	const id = await insertThread(forumId, null, authorId, title);
	await reply(id, authorId, content);
	return id;
});
export const postAtTable = (tableId, authorId, content) => db.transaction(async () => {
	const id = await db.value('SELECT id FROM forum_thread WHERE table_id = :tableId', { tableId });
	await reply(id ?? await insertThread(null, tableId, authorId, ''), authorId, content);
});
/** Supprime aussi le sujet si le message était le premier ou le dernier restant. */
export const deletePost = post => db.transaction(async () => {
	const { threadId } = post;
	const firstId = () => db.value('SELECT MIN(id) FROM forum_post WHERE thread_id = :threadId', { threadId });
	const isFirst = await firstId() === post.id;
	const isTable = await db.value('SELECT table_id FROM forum_thread WHERE id = :threadId', { threadId }) !== null;
	await db.run('DELETE FROM forum_post WHERE id = :id', { id: post.id });
	if (await firstId() === null || isFirst && !isTable) await db.run('DELETE FROM forum_thread WHERE id = :threadId', { threadId });
});

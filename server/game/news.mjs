import * as db from '../core/db.mjs';
import { now } from '../core/clock.mjs';

export const PICTURES = { generic: 'Nouvelle', bonus: 'Cadeau', tech: 'Technique', summer: 'Été' };
const MAX_SHOWN = 20;

export const latestNews = () => db.shapes('SELECT * FROM news ORDER BY id DESC LIMIT :limit', { limit: MAX_SHOWN });
export const findArticle = id => db.shaped('SELECT * FROM news WHERE id = :id', { id });
export const addArticle = async article => db.run(
	'INSERT INTO news (id, title, content, picture, published_at) VALUES (:id, :title, :content, :picture, :now)',
	{ ...article, id: await db.next('news'), now: now() },
);
export const updateArticle = (id, article) => db.run(
	'UPDATE news SET title = :title, content = :content, picture = :picture WHERE id = :id', { ...article, id },
);
export const deleteArticle = id => db.run('DELETE FROM news WHERE id = :id', { id });

import { found } from '../../core/http.mjs';
import { cutAt } from '../../core/text.mjs';
import { writeToAll } from '../../game/gifts.mjs';
import { PICTURES, addArticle, deleteArticle, findArticle, latestNews, updateArticle } from '../../game/news.mjs';
import { log } from '../../game/staff.mjs';
import { showPanel } from './panel.mjs';

const MAX_TITLE = 80, MAX_LENGTH = 10_000;

const find = async req => found(await findArticle(req.params.id));
const showNews = async (req, res, article, notes) => showPanel(req, res, 'news', {
	article, articles: await latestNews(), pictures: PICTURES,
}, notes);
function readFields(form) {
	const picture = form.text('picture');
	return {
		title: form.text('title', MAX_TITLE),
		content: form.text('content', MAX_LENGTH),
		picture: Object.hasOwn(PICTURES, picture) ? picture : 'generic',
	};
}
const isEmpty = ({ title, content }) => title === '' || content === '';

export const show = (req, res) => showNews(req, res, null);
export async function edit(req, res) { await showNews(req, res, await find(req)); }
export async function add(req, res) {
	const fields = readFields(req.form), { title, content } = fields, isLetter = req.form.has('letter');
	if (isEmpty(fields)) return showNews(req, res, null, { error: 'Il faut un titre et un texte.' });
	await addArticle(fields);
	if (isLetter) await writeToAll('all', cutAt(title, 60), content);
	await log(req.player, `a publié la nouvelle « ${title} »${isLetter ? ', envoyée à tous les joueurs' : ''}`);
	await showNews(req, res, null, { done: 'La nouvelle est publiée.' });
}
export async function save(req, res) {
	const article = await find(req), fields = readFields(req.form);
	if (isEmpty(fields)) return showNews(req, res, article, { error: 'Il faut un titre et un texte.' });
	await updateArticle(article.id, fields);
	await log(req.player, `a modifié la nouvelle « ${fields.title} »`);
	await showNews(req, res, null, { done: 'La nouvelle est enregistrée.' });
}
export async function remove(req, res) {
	const article = await find(req);
	await deleteArticle(article.id);
	await log(req.player, `a supprimé la nouvelle « ${article.title} »`);
	await showNews(req, res, null, { done: 'La nouvelle est supprimée.' });
}

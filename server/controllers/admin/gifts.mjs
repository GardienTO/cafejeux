import { found } from '../../core/http.mjs';
import { AUDIENCES, MAX_AMOUNT, giveToAll, playersOf, writeToAll } from '../../game/gifts.mjs';
import { CURRENCIES } from '../../game/purses.mjs';
import { log } from '../../game/staff.mjs';
import { showPanel } from './panel.mjs';

const MAX_LETTER = 10_000;

export async function show(req, res, notes) {
	const audiences = {};
	for (const [key, { label }] of Object.entries(AUDIENCES)) audiences[key] = `${label} (${(await playersOf(key)).length})`;
	await showPanel(req, res, 'gifts', { currencies: CURRENCIES, audiences }, notes);
}
function readAudience(form) {
	const audience = form.text('audience');
	found(Object.hasOwn(AUDIENCES, audience));
	return audience;
}
export async function give(req, res) {
	const { form } = req, audience = readAudience(form), currency = form.text('currency');
	found(Object.hasOwn(CURRENCIES, currency));
	const amount = Math.min(form.integer('amount'), MAX_AMOUNT);
	if (amount === 0) return show(req, res, { error: 'Indiquez une quantité.' });
	const count = await giveToAll(audience, currency, amount, form.has('letter') ? form.text('reason') : null);
	await log(req.player, `a donné ${amount} ${CURRENCIES[currency]} à ${count} joueur(s) (${AUDIENCES[audience].label})`);
	await show(req, res, { done: `${count} joueur(s) ont reçu ${amount} ${CURRENCIES[currency]}.` });
}
export async function write(req, res) {
	const audience = readAudience(req.form), text = req.form.text('text', MAX_LETTER);
	if (text === '') return show(req, res, { error: 'La lettre est vide.' });
	const count = await writeToAll(audience, req.form.text('subject', 60), text);
	await log(req.player, `a envoyé une lettre du café à ${count} joueur(s) (${AUDIENCES[audience].label})`);
	await show(req, res, { done: `La lettre a été envoyée à ${count} joueur(s).` });
}

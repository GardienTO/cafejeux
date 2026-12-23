import { HOUR, now } from '../../core/clock.mjs';
import { unfinishedDuels } from '../../game/audit.mjs';
import { releasedGames } from '../../game/games.mjs';
import { cancelDuel } from '../../game/referee.mjs';
import {
	SETTINGS, closure, notice, saveClosedGames, saveClosure as writeClosure, saveNotice as writeNotice, saveSetting, setting,
} from '../../game/settings.mjs';
import { log } from '../../game/staff.mjs';
import { showPanel } from './panel.mjs';

const MAX_NOTICE = 500;

export const show = (req, res, notes) => showPanel(req, res, 'settings', {
	notice: notice(now()),
	closure: closure(),
	settings: Object.entries(SETTINGS).map(([name, { initial, max, label }]) => ({ name, initial, max, label, value: setting(name) })),
	games: releasedGames,
}, notes);
async function finish(req, res, summary, done) {
	await log(req.player, summary);
	await show(req, res, { done });
}

/** Un texte vide retire l'annonce. */
export async function saveNotice(req, res) {
	const text = req.form.text('text', MAX_NOTICE), hours = Math.max(1, req.form.integer('hours'));
	if (text === '') {
		await writeNotice(null, 0);
		return finish(req, res, "a retiré l'annonce", "Il n'y a plus d'annonce.");
	}
	await writeNotice(text, now() + hours * HOUR);
	await finish(req, res, `a affiché une annonce pour ${hours} heure(s) : ${text}`, "L'annonce est affichée sur toutes les pages.");
}
/** Une raison vide rouvre le café. */
export async function saveClosure(req, res) {
	const reason = req.form.text('reason', MAX_NOTICE);
	if (reason === '') {
		await writeClosure(null);
		return finish(req, res, 'a ouvert le café', 'Le café est ouvert.');
	}
	await writeClosure(reason);
	// Les joueurs ne peuvent pas finir leur partie : personne ne doit la perdre.
	for (const duel of await unfinishedDuels()) await cancelDuel(duel);
	await finish(
		req, res, `a fermé le café : ${reason}`,
		'Le café est fermé : seuls les administrateurs peuvent entrer. Les parties en cours sont annulées.',
	);
}
export async function saveAmounts(req, res) {
	const changes = [];
	for (const [name, { max, label }] of Object.entries(SETTINGS)) {
		const value = Math.min(req.form.integer(name), max);
		if (!req.form.hasInteger(name) || value === setting(name)) continue;
		await saveSetting(name, value);
		changes.push(`${label} : ${value}`);
	}
	if (changes.length === 0) return show(req, res);
	await finish(req, res, `a changé des réglages (${changes.join(' ; ')})`, 'Les réglages sont enregistrés.');
}
export async function saveGames(req, res) {
	const closed = releasedGames.filter(game => !req.form.has(`open_${game.id}`));
	await saveClosedGames(closed.map(game => game.id));
	const summary = closed.length ? `a fermé ces jeux : ${closed.map(game => game.name).join(', ')}` : 'a ouvert tous les jeux';
	await finish(req, res, summary, 'La liste des jeux est enregistrée.');
}

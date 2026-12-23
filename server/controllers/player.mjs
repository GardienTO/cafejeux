// Réglages d'un joueur : avatar, boisson du jour, son, options de jeu, profil et parrainage.
import { config } from '../config.mjs';
import { today } from '../core/clock.mjs';
import { HttpError } from '../core/http.mjs';
import { chooseDrink, countDays, drinkOfDay } from '../game/drinks.mjs';
import { releasedGames } from '../game/games.mjs';
import { offerLetter } from '../game/messages.mjs';
import { isAvatar, saveAvatar, saveDisabledOptions, saveFriendlyObservable, saveProfile, saveSound, sponsoredBy } from '../game/players.mjs';
import { drinksOf, gameOptionsOf } from '../game/shop.mjs';

const OLDEST_BIRTHDAY = 1900;
const DAYS_BEFORE_LETTER = 3;
const SPONSOR_PAGES = { sponsor: 'sponsor/show', sponsorList: 'sponsor/list', sponsorWeb: 'sponsor/web' };

/** L'éditeur d'avatar envoie celui qui est choisi à cette même adresse. */
export const avatar = (req, res) => res.page('player/avatar', { player: req.player });
export async function changeAvatar(req, res) {
	const gfx = req.query.text('gfx');
	if (!isAvatar(gfx)) throw new HttpError(400);
	await saveAvatar(req.player.id, { gfx, gender: req.query.text('gender') === '1' ? 'female' : 'male' });
	res.load(`user/${req.player.number}`);
}

export async function drink(req, res) {
	if (await drinkOfDay(req.player.id)) return res.load('head', 'game');
	res.page('player/drink', { drinks: await drinksOf(req.player.id) });
}
export async function takeDrink(req, res) {
	const chosen = (await drinksOf(req.player.id)).find(({ id }) => req.query.hasInteger('id') && id === req.query.integer('id'));
	if (chosen) {
		await chooseDrink(req.player.id, chosen);
		if (await countDays(req.player.id) >= DAYS_BEFORE_LETTER) await offerLetter('loyalty', req.player.id);
	}
	await drink(req, res);
}

export async function changeSound(req, res) {
	await saveSound(req.player.id, req.query.text('v') === '1');
	res.load('head');
}
export async function options(req, res) {
	res.page('player/options', { player: req.player, games: releasedGames, owned: await gameOptionsOf(req.player.id) });
}
export async function changeOptions(req, res) {
	const owned = await gameOptionsOf(req.player.id);
	await saveDisabledOptions(req.player.id, owned.filter(key => !req.form.has(`opt_${key}`)));
	res.load('user/options');
}

export const profileForm = (req, res) => res.page('player/profile', { player: req.player });
/** « 1990-05-21 », ou null pour une date qui n'existe pas. */
function readDate(year, month, day) {
	const date = new Date(Date.UTC(year, month - 1, day)), text = date.toISOString().slice(0, 10);
	const exists = date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
	return exists && year >= OLDEST_BIRTHDAY && text <= today() ? text : null;
}
export async function changeProfile(req, res) {
	const [day, month, year] = ['birthdayD', 'birthdayM', 'birthdayY'].map(name => req.form.integer(name));
	const isGiven = day > 0 || month > 0 || year > 0;
	const birthday = isGiven ? readDate(year, month, day) : null;
	if (isGiven && birthday === null) return res.errors("La date de naissance n'est pas valide.");
	await saveProfile(req.player.id, birthday, req.form.text('city', 50));
	res.load(`user/${req.player.number}`);
}
export async function changeFriendlyObservable(req, res) {
	await saveFriendlyObservable(req.player.id, !req.player.friendlyObservable);
	res.load(`user/${req.player.number}`);
}

export const sponsor = page => async (req, res) => res.page(SPONSOR_PAGES[page], {
	address: `${config.siteUri}/?ref=${req.player.number}`, site: config.siteUri, sponsored: await sponsoredBy(req.player.id),
});

// Ce qui passe avant les pages : d'où vient la demande, qui la fait, et s'il en a le droit.
import { config } from './config.mjs';
import { shortDate } from './core/clock.mjs';
import { HttpError } from './core/http.mjs';
import { allows, findPlayer, nextStep } from './game/players.mjs';
import { closure } from './game/settings.mjs';
import { isAdministrator, isModerator } from './game/staff.mjs';

export function securityHeaders(req, res, next) {
	res.set({
		// Le client d'origine a besoin de scripts en ligne et de eval. Les logos des tables viennent de n'importe quel site.
		'Content-Security-Policy': `default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; `
			+ `img-src 'self' https: data: blob:; connect-src 'self'; base-uri 'self'; form-action 'self' ${config.eternaltwin.uri}; frame-ancestors 'self'`,
		'Referrer-Policy': 'same-origin',
		'X-Content-Type-Options': 'nosniff',
	});
	next();
}

/** Un autre site ne peut rien faire faire à un joueur. Une adresse tapée ne peut que lire. */
export function sameOrigin(req, res, next) {
	const site = req.get('Sec-Fetch-Site'), origin = req.get('Origin');
	const isReading = req.method === 'GET' || req.method === 'HEAD';
	const isOurs = site === undefined
		? origin === undefined ? isReading : origin === config.origin
		: site === 'same-origin' || site === 'none' && isReading;
	if (!isOurs) throw new HttpError(403);
	next();
}

export async function currentPlayer(req) {
	const id = req.session.get('playerId');
	return id === null ? null : findPlayer(id);
}
/** Restent dehors les joueurs bannis, et tous sauf les administrateurs quand le café est fermé. */
export const isOpenFor = player => player !== null && isAdministrator(player) || closure() === null && !player?.isBanned;

export async function requirePlayer(req, res, next) {
	const player = await currentPlayer(req);
	if (player === null || !isOpenFor(player)) return res.reboot();
	req.player = player;
	next();
}
/** Un avatar et la boisson du jour. */
export async function requireSetup(req, res, next) {
	const step = await nextStep(req.player);
	if (step !== null) return res.load(step);
	next();
}
export function requireVoice(req, res, next) {
	if (req.method !== 'POST' || !req.player.isMuted) return next();
	res.alert(`Un modérateur vous a privé de parole : vous pourrez écrire de nouveau à partir de cette date : ${shortDate(req.player.mutedUntil)}.`);
}
/** `name` : voir LIMITS dans game/players.mjs. */
export const limit = name => async (req, res, next) => {
	if (req.method !== 'POST' || await allows(req.player.id, name)) return next();
	res.alert('Pas si vite ! Attendez un peu avant de recommencer.');
};
/** Les autres ne savent pas que ces pages existent. */
export function requireModerator(req, res, next) {
	if (!isModerator(req.player)) throw new HttpError(404);
	next();
}
export function requireAdministrator(req, res, next) {
	if (!isAdministrator(req.player)) throw new HttpError(404);
	next();
}

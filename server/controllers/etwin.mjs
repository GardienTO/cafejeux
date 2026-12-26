// Connexion avec Eternaltwin (OAuth 2, https://eternaltwin.org/docs/app/etwin-oauth). Le jeton d'accès sert à lire l'identité du joueur,
// puis est jeté, sauf s'il permet d'écrire sur le forum d'Eternaltwin : la session le garde alors.
import { randomBytes, timingSafeEqual } from 'node:crypto';
import { config } from '../config.mjs';
import { signIn } from '../game/entrance.mjs';
import { isLinked } from '../game/forums.mjs';

const TIMEOUT = 10_000;
/** Refus que le joueur peut comprendre, par code d'erreur d'Eternaltwin. */
const REFUSALS = {
	Q1012: "Acceptez d'abord les conditions d'utilisation sur Eternaltwin.",
	Q1013: 'Votre compte Eternaltwin est banni.',
	Q1014: "Confirmez d'abord votre adresse e-mail sur Eternaltwin.",
};

/** Réponse JSON, même pour un refus : { code, message }. */
async function ask(path, headers, body) {
	const response = await fetch(config.eternaltwin.api + path, {
		method: body ? 'POST' : 'GET',
		signal: AbortSignal.timeout(TIMEOUT),
		redirect: 'error',
		headers: { ...headers, Accept: 'application/json', ...(body && { 'Content-Type': 'application/json' }) },
		body: body && JSON.stringify(body),
	});
	const text = await response.text();
	try { return JSON.parse(text); } catch { throw new Error(`Eternaltwin ${path} : réponse ${response.status} illisible`); }
}

/** Les tests remplacent cette fonction. Rend { id, name, forumToken }, ou { refusal } avec un code d'erreur. */
export const provider = {
	async identify(code) {
		const { id, secret } = config.eternaltwin;
		const token = await ask('/oauth/token', { Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString('base64')}` }, {
			code, grant_type: 'authorization_code',
		});
		if (typeof token.access_token !== 'string') return { refusal: String(token.code) };
		const self = await ask('/api/v1/auth/self', { Authorization: `Bearer ${token.access_token}` });
		const name = self.user?.display_name?.current?.value;
		if (self.type !== 'AccessToken' || !/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(self.user?.id) || typeof name !== 'string') {
			throw new Error("Eternaltwin : ce compte n'est pas celui d'un joueur");
		}
		return { id: self.user.id, name, forumToken: isLinked() && self.scopes?.forum_write === true ? token.access_token : null };
	},
};

const goHome = (res, query = '') => res.redirect(`/${query}`);
const fail = (res, status, message) => res.status(status).page('error', { message });

export async function start(req, res) {
	const { uri, id, callback } = config.eternaltwin;
	const state = randomBytes(32).toString('hex');
	await req.session.save({ state });
	const scope = isLinked() ? 'base forum:write' : 'base';
	const query = new URLSearchParams({ response_type: 'code', client_id: id, redirect_uri: callback, state, scope });
	// Eternaltwin ne lit pas « + » comme une espace.
	res.redirect(`${uri}/oauth/authorize?${query.toString().replaceAll('+', '%20')}`);
}

export async function callback(req, res) {
	const expected = req.session.get('state') ?? '', state = req.query.text('state');
	// Une demande ne sert qu'une fois.
	if (expected) await req.session.save({ state: null });
	if (!expected || expected.length !== state.length || !timingSafeEqual(Buffer.from(expected), Buffer.from(state))) {
		return fail(res, 400, 'Cette demande de connexion a expiré.');
	}
	if (req.query.text('error') === 'access_denied') return goHome(res, '?login=refused');
	const code = req.query.text('code', 1000);
	if (code === '') return fail(res, 400, "Eternaltwin n'a pas renvoyé de code de connexion.");
	let identity;
	try {
		identity = await provider.identify(code);
	} catch (error) {
		console.error('Connexion :', error);
		return fail(res, 502, "Eternaltwin n'a pas pu confirmer votre identité.");
	}
	if (identity.refusal) {
		const message = REFUSALS[identity.refusal];
		if (message) return fail(res, 403, message);
		console.error('Connexion refusée par Eternaltwin :', identity.refusal);
		return fail(res, 502, "Eternaltwin n'a pas pu confirmer votre identité.");
	}
	await signIn(req.session, identity);
	goHome(res);
}

export async function signOut(req, res) {
	await req.session.destroy();
	res.reboot();
}
/** Pour qui ne voit que closed.html.twig. */
export async function leave(req, res) {
	await req.session.destroy();
	goHome(res);
}

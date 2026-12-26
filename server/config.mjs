// Réglages : variables d'environnement, ou fichier .env à la racine (voir .env.example). PORT, SELF_URL, ETERNALTWIN_* et
// DATABASE_URL sont écrites par Katal, l'outil de mise en ligne d'Eternaltwin.
import fs from 'node:fs';
import path from 'node:path';

export const ROOT = path.resolve(import.meta.dirname, '..');
export const PUBLIC = path.join(ROOT, 'public');
export const TIMEZONE = 'Europe/Paris';
const DEV_SECRET = 'dev_secret';
/** Compte Eternaltwin de l'auteur du portage. */
const DEFAULT_ADMINISTRATOR = '6969408d-8faa-4884-b1d1-7bf9a3b7bff0';

export function loadEnvFile() {
	const file = path.join(ROOT, '.env');
	if (fs.existsSync(file)) process.loadEnvFile(file);
}

const withoutSlash = uri => uri.replace(/\/+$/, '');
const list = text => (text ?? '').split(',').map(id => id.trim()).filter(Boolean);

export function readConfig(env = process.env) {
	const get = (name, fallback = null) => env[name] || fallback;
	const siteUri = withoutSlash(get('SELF_URL', 'http://localhost:8080'));
	const uri = withoutSlash(get('ETERNALTWIN_URL', ''));
	const api = withoutSlash(get('CAFEJEUX_ETWIN_API', uri));
	for (const [name, address] of Object.entries({ SELF_URL: siteUri, ETERNALTWIN_URL: uri, CAFEJEUX_ETWIN_API: api })) {
		if (!/^https?:\/\/[^/?#]+$/.test(address)) throw new Error(`${name} : adresse http(s) sans dossier attendue : ${address}`);
	}
	const { origin, protocol } = new URL(siteUri);
	const isSecure = protocol === 'https:';
	const id = get('ETERNALTWIN_CLIENT_ID'), secret = get('ETERNALTWIN_CLIENT_SECRET');
	if (!id || !secret) throw new Error('ETERNALTWIN_CLIENT_ID et ETERNALTWIN_CLIENT_SECRET sont obligatoires');
	if (isSecure && secret === DEV_SECRET) throw new Error('Le secret Eternaltwin de développement est refusé en https');

	// Sur un Eternaltwin de test, les noms suffisent. En ligne, chacun choisit le sien : seuls les ids prouvent quelque chose.
	const isLocal = !isSecure && secret === DEV_SECRET;
	const named = get('CAFEJEUX_ADMINISTRATORS', DEFAULT_ADMINISTRATOR);
	const administrators = named === 'aucun' ? [] : list(named);
	for (const player of administrators) {
		if (!isLocal && !/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(player)) {
			throw new Error(`CAFEJEUX_ADMINISTRATORS : id Eternaltwin attendu : ${player}`);
		}
	}
	const forumSections = list(env.CAFEJEUX_ETWIN_FORUM);
	for (const section of forumSections) {
		if (!/^[\w-]{1,36}$/.test(section)) throw new Error(`CAFEJEUX_ETWIN_FORUM : clé ou id de section attendu : ${section}`);
	}
	return {
		port: Number(get('PORT', 8080)),
		host: get('HOST', '127.0.0.1'),
		siteUri,
		origin,
		isSecure,
		isLocal,
		eternaltwin: { uri, api, id, secret, callback: `${siteUri}/oauth/callback` },
		databaseUrl: get('DATABASE_URL', 'postgres://cafejeux:cafejeux@127.0.0.1:5432/cafejeux'),
		administrators,
		forumSections,
		moderators: list(env.CAFEJEUX_MODERATORS),
	};
}

/** Remplie au démarrage par configure() : les modules la lisent quand ils s'en servent. */
export const config = {};
export function configure(env = process.env) {
	return Object.assign(config, readConfig(env));
}

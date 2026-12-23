// Sessions dans la base. Le navigateur garde un jeton tiré au hasard, et la base seulement son empreinte.
import { createHash, randomBytes } from 'node:crypto';
import { config } from '../config.mjs';
import { DAY, HOUR, now } from './clock.mjs';
import * as db from './db.mjs';

/** Après ce temps sans visite, il faut entrer de nouveau. */
const LIFETIME = DAY;
/** L'écrire à chaque demande serait du gâchis. */
const PRECISION = HOUR;

export const hash = token => createHash('sha256').update(token).digest('hex');

/** En https, le navigateur refuse ces noms à un autre site du même domaine. */
const cookieName = name => config.isSecure ? `__Host-${name}` : name;
const cookieOptions = () => ({ httpOnly: true, sameSite: 'lax', secure: config.isSecure, path: '/' });
export function readCookie(req, name) {
	const start = `${cookieName(name)}=`;
	return (req.headers.cookie ?? '').split(';').map(text => text.trim()).find(text => text.startsWith(start))?.slice(start.length) ?? null;
}
export const writeCookie = (res, name, value, options = {}) => res.cookie(cookieName(name), value, { ...cookieOptions(), ...options });

class Session {
	#res;
	#token;
	#data;
	constructor(res, token, data) {
		this.#res = res;
		this.#token = token;
		this.#data = data;
	}
	get(name) { return this.#data[name] ?? null; }
	/** `changes` : null retire une valeur. */
	async save(changes) {
		this.#data = Object.fromEntries(Object.entries({ ...this.#data, ...changes }).filter(([, value]) => value !== null));
		if (this.#token === null) {
			this.#token = randomBytes(32).toString('hex');
			writeCookie(this.#res, 'cafejeux', this.#token);
			await db.run('DELETE FROM session WHERE expires_at <= :now', { now: now() });
		}
		await db.run(
			`INSERT INTO session (id, data, expires_at) VALUES (:id, :data, :end)
			 ON CONFLICT (id) DO UPDATE SET data = excluded.data, expires_at = excluded.expires_at`,
			{ id: hash(this.#token), data: JSON.stringify(this.#data), end: now() + LIFETIME },
		);
	}
	/** Nouveau jeton à chaque changement de joueur : un jeton connu d'avance ne sert à rien. */
	async renew(data) {
		await this.#forget();
		this.#data = {};
		await this.save(data);
	}
	async destroy() {
		await this.#forget();
		this.#data = {};
		this.#res.clearCookie(cookieName('cafejeux'), cookieOptions());
	}
	async #forget() {
		if (this.#token !== null) await db.run('DELETE FROM session WHERE id = :id', { id: hash(this.#token) });
		this.#token = null;
	}
}

export async function openSession(req, res, next) {
	const token = readCookie(req, 'cafejeux');
	const id = token === null ? null : hash(token);
	const line = id && await db.row('SELECT data, expires_at FROM session WHERE id = :id AND expires_at > :now', { id, now: now() });
	req.session = new Session(res, line ? token : null, line?.data ?? {});
	if (line && line.expires_at < now() + LIFETIME - PRECISION) {
		await db.run('UPDATE session SET expires_at = :end WHERE id = :id', { id, end: now() + LIFETIME });
	}
	next();
}

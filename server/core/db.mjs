// Base PostgreSQL. Les requêtes nomment leurs valeurs, comme « :id ». Dans transaction(), toutes les requêtes passent par la
// même connexion, où qu'elles soient écrites.
import { AsyncLocalStorage } from 'node:async_hooks';
import fs from 'node:fs';
import path from 'node:path';
import pg from 'pg';

pg.types.setTypeParser(pg.types.builtins.INT8, Number);
pg.types.setTypeParser(pg.types.builtins.NUMERIC, Number);

const SCHEMA = path.join(import.meta.dirname, '../schema.sql');
const current = new AsyncLocalStorage();
let pool = null;

export function connect(databaseUrl) {
	const url = new URL(databaseUrl);
	// Paramètres pour d'autres clients, que PostgreSQL refuserait.
	for (const name of ['version', 'charset', 'connection_limit']) url.searchParams.delete(name);
	pool = new pg.Pool({ connectionString: url.href, max: 20, connectionTimeoutMillis: 10_000, application_name: 'cafejeux' });
	pool.on('error', error => console.error('Base : connexion perdue :', error.message));
}
/** Pour les tests : tout objet avec query() et connect(). */
export function usePool(other) { pool = other; }
export const disconnect = () => pool.end();

const prepared = new Map();
function prepare(sql) {
	let query = prepared.get(sql);
	if (!query) {
		const names = [];
		const text = sql.replace(/(?<!:):([a-z]\w*)/gi, (_, name) => {
			if (!names.includes(name)) names.push(name);
			return `$${names.indexOf(name) + 1}`;
		});
		query = { text, names };
		if (prepared.size < 1000) prepared.set(sql, query);
	}
	return query;
}

function execute(sql, values = {}) {
	const { text, names } = prepare(sql);
	const parameters = names.map(name => {
		if (values[name] === undefined) throw new Error(`Il manque la valeur « ${name} » : ${sql}`);
		return values[name];
	});
	return (current.getStore() ?? pool).query(text, parameters);
}

export const rows = async (sql, values) => (await execute(sql, values)).rows;
export const row = async (sql, values) => (await rows(sql, values))[0] ?? null;
export const column = async (sql, values) => (await rows(sql, values)).map(line => Object.values(line)[0]);
/** Première valeur, ou null. */
export const value = async (sql, values) => (await column(sql, values))[0] ?? null;
export const count = async (sql, values) => Number(await value(sql, values) ?? 0);
/** Nombre de lignes changées. */
export const run = async (sql, values) => (await execute(sql, values)).rowCount;

/** Ligne aux noms du JavaScript : « author_id » devient « authorId ». */
export const shape = line => Object.fromEntries(
	Object.entries(line).map(([name, v]) => [name.replace(/_([a-z0-9])/g, (_, letter) => letter.toUpperCase()), v]),
);
export const shapes = async (sql, values) => (await rows(sql, values)).map(shape);
export const shaped = async (sql, values) => (await shapes(sql, values))[0] ?? null;

/** Prochain nombre d'une suite, à partir de 1. */
export const next = sequence => count(
	`INSERT INTO sequence (name, value) VALUES (:sequence, 1)
	 ON CONFLICT (name) DO UPDATE SET value = sequence.value + 1 RETURNING value`,
	{ sequence },
);

/** Modèle LIKE d'un texte des joueurs, avec ESCAPE '!'. */
export const like = text => text.toLowerCase().replace(/[!%_]/g, '!$&');
export const pages = (total, perPage) => Math.max(1, Math.ceil(total / perPage));

/** Tout est enregistré ensemble, ou rien. Les transactions peuvent s'imbriquer. */
export async function transaction(action) {
	if (current.getStore()) return action();
	const client = await pool.connect();
	let broken;
	try {
		await client.query('BEGIN');
		try {
			const result = await current.run(client, action);
			await client.query('COMMIT');
			return result;
		} catch (error) {
			await client.query('ROLLBACK').catch(e => { broken = e; });
			throw error;
		}
	} finally {
		client.release(broken);
	}
}

/** Crée ce qui manque, sans toucher au reste. */
export const applySchema = () => pool.query(fs.readFileSync(SCHEMA, 'utf8'));
export const hasSchema = async () => await value(`SELECT to_regclass('session')::text`) !== null;

// Ce que les administrateurs changent sans toucher aux fichiers. Gardé en mémoire, relu après chaque changement.
import * as db from '../core/db.mjs';

/** Nom => valeur de départ, plus grande valeur et texte pour l'administration. */
export const SETTINGS = {
	white_sugars: { initial: 3, max: 100, label: 'Sucres blancs reçus chaque jour' },
	daily_round: { initial: 20, max: 10_000, label: 'Sucres roux de la tournée du patron' },
	sponsor_percentage: { initial: 15, max: 100, label: 'Part du parrain, en % de la tournée' },
	gift_days: { initial: 0, max: 3650, label: "Jours d'ancienneté pour offrir du sucre à un joueur (0 : dès l'inscription)" },
	victory_caps: { initial: 1, max: 10_000, label: 'Caps gagnées par victoire' },
	shortest_game: { initial: 30, max: 600, label: "Secondes de jeu avant qu'une victoire rapporte caps et points (0 : toujours)" },
	robot_delay: { initial: 5, max: 300, label: "Secondes d'attente avant qu'un robot vienne (0 : tout de suite)" },
	robot_easy_caps: { initial: 1, max: 100, label: 'Caps gagnées contre un robot facile' },
	robot_medium_caps: { initial: 2, max: 100, label: 'Caps gagnées contre un robot moyen' },
	robot_hard_caps: { initial: 3, max: 100, label: 'Caps gagnées contre un robot difficile' },
	robot_caps: { initial: 10, max: 10_000, label: 'Caps max par jour contre les robots (0 : ils ne rapportent rien)' },
	table_price: { initial: 30, max: 10_000, label: "Prix d'une table, en sucres roux" },
	advert_price: { initial: 4, max: 10_000, label: "Prix d'une annonce de table, en sucres roux" },
};

let values = {};

/** À lancer au démarrage. */
export async function loadSettings() {
	values = Object.fromEntries((await db.rows('SELECT name, value FROM setting')).map(line => [line.name, line.value]));
}

async function write(name, value) {
	if (value === null) await db.run('DELETE FROM setting WHERE name = :name', { name });
	else {
		await db.run(
			'INSERT INTO setting (name, value) VALUES (:name, :value) ON CONFLICT (name) DO UPDATE SET value = excluded.value',
			{ name, value },
		);
	}
	await loadSettings();
}

export function setting(name) {
	if (!SETTINGS[name]) throw new Error(`Réglage inconnu : ${name}`);
	return values[name] === undefined ? SETTINGS[name].initial : Number(values[name]);
}
export const saveSetting = (name, value) => write(name, value === SETTINGS[name].initial ? null : String(value));

/** Jeux que personne ne peut lancer. */
export const closedGames = () => values.closed_games ? values.closed_games.split(',').map(Number) : [];
export const saveClosedGames = ids => write('closed_games', ids.length ? ids.join(',') : null);

/** Prix changés, par article ; null quand il n'est plus en vente. */
export const prices = () => JSON.parse(values.shop ?? '{}');
export const savePrices = changed => write('shop', Object.keys(changed).length ? JSON.stringify(changed) : null);

export function notice(now) {
	const [until, ...words] = (values.notice ?? '0 ').split(' ');
	return Number(until) > now ? words.join(' ') : null;
}
export const saveNotice = (text, until) => write('notice', text === null ? null : `${until} ${text}`);

/** Raison de la fermeture, null quand le café est ouvert. */
export const closure = () => values.closure ?? null;
export const saveClosure = reason => write('closure', reason);

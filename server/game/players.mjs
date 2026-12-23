// Joueurs : compte, avatar, profil, peines, et limites contre les abus.
import * as db from '../core/db.mjs';
import { HOUR, MINUTE, age, now, today } from '../core/clock.mjs';

/** Les navigateurs donnent des nouvelles toutes les quelques secondes : après ce silence, le joueur est parti. */
const ONLINE_FOR = 40_000;
/** Fin des peines sans fin : l'an 2100. */
export const FOREVER = 4_102_444_800_000;
/** Plus grande valeur de chaque nombre d'un avatar, dans l'ordre de l'éditeur. */
const AVATAR_MAX = [58, 0, 10, 3, 17, 6, 14, 10, 8, 4, 4, 14, 14, 8, 5, 14, 14, 14];

export const onlineSince = () => now() - ONLINE_FOR;

export class Player {
	constructor(line) {
		const { avatarGfx, avatarGender, disabledOptions, ...rest } = db.shape(line);
		Object.assign(this, rest);
		this.avatar = avatarGfx === null ? null : { gfx: avatarGfx, gender: avatarGender };
		this.disabledOptions = disabledOptions === '' ? [] : disabledOptions.split(',');
	}
	get isOnline() { return this.seenAt >= onlineSince(); }
	get isBanned() { return this.bannedUntil > now(); }
	get isBannedForever() { return this.bannedUntil >= FOREVER; }
	get isMuted() { return this.mutedUntil > now(); }
	get isFemale() { return this.avatar?.gender === 'female'; }
	get age() { return this.birthday === null ? null : age(this.birthday); }
}

const hydrate = line => line === null ? null : new Player(line);
const select = async (sql, values) => (await db.rows(`SELECT * FROM player ${sql}`, values)).map(hydrate);

export const findPlayer = async id => hydrate(await db.row('SELECT * FROM player WHERE id = :id', { id }));
export const findByNumber = async number => hydrate(await db.row('SELECT * FROM player WHERE number = :number', { number }));
/** Qui a changé de nom entre-temps s'est connecté il y a plus longtemps. */
export const findByName = async name => hydrate(await db.row(
	'SELECT * FROM player WHERE lower(display_name) = lower(:name) ORDER BY last_sign_in_at DESC LIMIT 1', { name: name.trim() },
));
/** Joueurs par id. */
export async function findPlayers(ids) {
	const wanted = [...new Set(ids)].filter(Boolean);
	const players = await select('WHERE id = ANY(:wanted)', { wanted });
	return Object.fromEntries(players.map(player => [player.id, player]));
}
/** Verrouille ces joueurs jusqu'à la fin de la transaction : personne ne commence deux parties à la fois. */
export const lockPlayers = ids => db.run('SELECT id FROM player WHERE id = ANY(:ids) ORDER BY id FOR UPDATE', { ids });
export const searchPlayers = (prefix, seenSince, limit) => select(
	`WHERE lower(display_name) LIKE :pattern ESCAPE '!' AND seen_at >= :seenSince ORDER BY lower(display_name) LIMIT :limit`,
	{ pattern: `${db.like(prefix)}%`, seenSince, limit },
);
export const sponsoredBy = id => select('WHERE sponsor_id = :id ORDER BY number DESC', { id });
export const namedModerators = () => select('WHERE is_moderator ORDER BY lower(display_name)');
export const byName = (a, b) => a.displayName.localeCompare(b.displayName, 'fr', { sensitivity: 'base' });

/** Crée le compte la première fois. `sponsorNumber` : joueur qui a amené le nouveau. */
export function recordSignIn(id, name, sponsorNumber = null) {
	return db.transaction(async () => {
		const known = await db.run('UPDATE player SET display_name = :name, last_sign_in_at = :now WHERE id = :id', { id, name, now: now() });
		if (known > 0) return;
		const sponsor = sponsorNumber === null ? null : await findByNumber(sponsorNumber);
		await db.run(
			`INSERT INTO player (id, number, display_name, created_at, last_sign_in_at, sponsor_id)
			 VALUES (:id, :number, :name, :now, :now, :sponsor)`,
			{ id, number: await db.next('player'), name, now: now(), sponsor: sponsor?.id ?? null },
		);
		// Ce qui avait été décidé avant la suppression de son compte.
		const penalty = await db.row('SELECT * FROM penalty WHERE player_id = :id', { id });
		if (penalty) {
			await saveBan(id, penalty.banned_until, penalty.ban_reason);
			await saveMute(id, penalty.muted_until);
			await db.run('DELETE FROM penalty WHERE player_id = :id', { id });
		}
	});
}

const save = column => (id, value) => db.run(`UPDATE player SET ${column} = :value WHERE id = :id`, { id, value });
export const saveSound = save('sound_enabled');
export const saveFriendlyObservable = save('friendly_observable');
export const saveContactsOnly = save('contacts_only');
export const markSeen = save('seen_at');
/** 0 pour lui rendre la parole. */
export const saveMute = save('muted_until');
export const saveModerator = save('is_moderator');
export const saveStaffNote = save('staff_note');
export const saveDisabledOptions = (id, keys) => save('disabled_options')(id, keys.join(','));
export const saveAvatar = (id, { gfx, gender }) => db.run(
	'UPDATE player SET avatar_gfx = :gfx, avatar_gender = :gender WHERE id = :id', { id, gfx, gender },
);
export const saveProfile = (id, birthday, city) => db.run(
	'UPDATE player SET birthday = :birthday, city = :city WHERE id = :id', { id, birthday, city },
);
/** `until` : 0 pour laisser revenir le joueur. */
export const saveBan = (id, until, reason) => db.run(
	'UPDATE player SET banned_until = :until, ban_reason = :reason WHERE id = :id', { id, until, reason },
);

/** Ses tables doivent être supprimées avant. Les peines sont gardées : sinon, un joueur banni n'aurait qu'à revenir. */
export const deletePlayer = id => db.transaction(async () => {
	await db.run(
		`INSERT INTO penalty (player_id, banned_until, ban_reason, muted_until)
		 SELECT id, banned_until, ban_reason, muted_until FROM player WHERE id = :id AND (banned_until > 0 OR muted_until > 0)`,
		{ id },
	);
	await db.run('UPDATE player SET sponsor_id = NULL WHERE sponsor_id = :id', { id });
	await db.run('DELETE FROM player WHERE id = :id', { id });
});

/** 18 nombres séparés par des virgules, que comprend le dessin d'origine. */
export function isAvatar(gfx) {
	const values = gfx.split(',');
	return values.length === AVATAR_MAX.length && values.every((value, i) => /^\d{1,2}$/.test(value) && Number(value) <= AVATAR_MAX[i]);
}

/** Ce que personne n'a besoin de faire très souvent : nombre de fois, et durée du compte. */
export const LIMITS = {
	chat: [30, MINUTE],
	letters: [20, 10 * MINUTE],
	posts: [30, 10 * MINUTE],
	reports: [10, HOUR],
	gifts: [20, HOUR],
	invitations: [20, HOUR],
	applications: [20, HOUR],
};
/** Faux quand le joueur doit attendre. */
export async function allows(playerId, limit) {
	const [times, duration] = LIMITS[limit];
	return await db.count(
		`INSERT INTO player_usage (player_id, action, started_at, uses) VALUES (:playerId, :limit, :now, 1)
		 ON CONFLICT (player_id, action) DO UPDATE SET
		   uses = CASE WHEN player_usage.started_at <= :old THEN 1 ELSE player_usage.uses + 1 END,
		   started_at = CASE WHEN player_usage.started_at <= :old THEN excluded.started_at ELSE player_usage.started_at END
		 RETURNING uses`,
		{ playerId, limit, now: now(), old: now() - duration },
	) <= times;
}

/** À faire avant d'entrer : un avatar à la première visite, puis une boisson chaque jour. Null quand le joueur peut entrer. */
export async function nextStep(player) {
	if (player.avatar === null) return 'user/avatar';
	const drink = await db.value('SELECT drink_id FROM daily_drink WHERE player_id = :id AND day = :day', { id: player.id, day: today() });
	return drink === null ? 'user/drink' : null;
}

// Amis (« friend ») et joueurs bloqués (« blocked ») : jamais les deux à la fois.
import * as db from '../core/db.mjs';
import { byName, findPlayers } from './players.mjs';

export async function addContact(playerId, otherId, kind) {
	if (playerId === otherId) return;
	await db.run(
		`INSERT INTO contact (player_id, other_id, kind) VALUES (:playerId, :otherId, :kind)
		 ON CONFLICT (player_id, other_id) DO UPDATE SET kind = excluded.kind`,
		{ playerId, otherId, kind },
	);
}
export const removeContact = (playerId, otherId) => db.run(
	'DELETE FROM contact WHERE player_id = :playerId AND other_id = :otherId', { playerId, otherId },
);
export const contactKind = (playerId, otherId) => db.value(
	'SELECT kind FROM contact WHERE player_id = :playerId AND other_id = :otherId', { playerId, otherId },
);
/** L'un des deux a bloqué l'autre. */
export const areSeparated = async (a, b) => await db.count(
	`SELECT COUNT(*) FROM contact WHERE kind = 'blocked' AND (player_id = :a AND other_id = :b OR player_id = :b AND other_id = :a)`, { a, b },
) > 0;
export async function contactsOf(playerId, kind) {
	const ids = await db.column('SELECT other_id FROM contact WHERE player_id = :playerId AND kind = :kind', { playerId, kind });
	return Object.values(await findPlayers(ids)).sort(byName);
}

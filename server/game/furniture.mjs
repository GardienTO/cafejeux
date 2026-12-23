// Meubles des joueurs, et leur place dans la salle d'une table. Dans une salle (format : room-codec.mjs), chaque objet a `_id`, le
// modèle, `_dbid`, l'id du meuble ou 0 s'il est gratuit, `_x`, `_y`, et `_fl`, son orientation.
import * as db from '../core/db.mjs';
import { findPlayers } from './players.mjs';
import { InvalidRoomError, decodeRoom, encodeRoom } from './room-codec.mjs';

/** Meubles de toutes les tables : nombre par modèle. Les deux derniers se posent aux murs. */
const FREE_PIECES = { 2: 2, 101: 1, 102: 1, 201: 10, 1001: 1, 1002: 1 };
const MAX_COORDINATE = 420, MAX_TURN = 3;

export const addFurniture = async (playerId, model) => db.run(
	'INSERT INTO furniture (id, player_id, model) VALUES (:id, :playerId, :model)', { id: await db.next('furniture'), playerId, model },
);
export const furnitureOf = playerId => db.shapes('SELECT * FROM furniture WHERE player_id = :playerId ORDER BY model, id', { playerId });
export const findFurniture = id => db.shaped('SELECT * FROM furniture WHERE id = :id', { id });
/** Le meuble doit d'abord être retiré de sa table, par takeBack(). */
export const deleteFurniture = id => db.run('DELETE FROM furniture WHERE id = :id', { id });

/** Meubles des membres de la table, pas déjà placés ailleurs. */
const availableFor = tableId => db.shapes(
	`SELECT furniture.* FROM furniture JOIN table_member ON table_member.player_id = furniture.player_id
	   AND table_member.table_id = :tableId AND NOT table_member.is_pending
	 WHERE furniture.table_id IS NULL OR furniture.table_id = :tableId ORDER BY furniture.id`, { tableId },
);
async function place(tableId, ids) {
	await db.run('UPDATE furniture SET table_id = NULL WHERE table_id = :tableId', { tableId });
	await db.run('UPDATE furniture SET table_id = :tableId WHERE id = ANY(:ids)', { tableId, ids });
}
const writeRoom = (tableId, objects) => db.run(
	'UPDATE game_table SET room = :room WHERE id = :tableId', { tableId, room: encodeRoom(objects) },
);

/** Meubles à placer, pour l'éditeur. */
export async function stockOf(tableId) {
	const pieces = await availableFor(tableId);
	const owners = await findPlayers(pieces.map(piece => piece.playerId));
	return encodeRoom(pieces.map(({ id, model, playerId }) => ({ _dbid: id, _id: model, _uname: owners[playerId].displayName })));
}

function check(object) {
	const integer = (name, max) => {
		const value = object[name];
		if (!Number.isInteger(value) || value < 0 || value > max) throw new InvalidRoomError(`${name} non valide`);
		return value;
	};
	return {
		_dbid: integer('_dbid', 2 ** 31 - 1),
		_x: integer('_x', MAX_COORDINATE),
		_y: integer('_y', MAX_COORDINATE),
		_fl: integer('_fl', MAX_TURN),
		_id: integer('_id', 2 ** 31 - 1),
	};
}

/** Lance InvalidRoomError quand la salle utilise un meuble que la table n'a pas. */
export const saveRoom = (tableId, room) => db.transaction(async () => {
	const available = new Map((await availableFor(tableId)).map(piece => [piece.id, piece.model]));
	const free = { ...FREE_PIECES };
	const objects = decodeRoom(room).map(check);
	const used = [];
	for (const { _id: model, _dbid: id } of objects) {
		if (id === 0) {
			free[model] = (free[model] ?? 0) - 1;
			if (free[model] < 0) throw new InvalidRoomError(`Trop de meubles gratuits du modèle ${model}`);
		} else {
			if (available.get(id) !== model) throw new InvalidRoomError(`Le meuble ${id} n'est pas disponible`);
			available.delete(id);
			used.push(id);
		}
	}
	await place(tableId, used);
	await writeRoom(tableId, objects);
});

const remove = (tableId, mustLeave) => db.transaction(async () => {
	const room = await db.value('SELECT room FROM game_table WHERE id = :tableId', { tableId });
	if (!room) return;
	const kept = [];
	for (const object of decodeRoom(room)) {
		const piece = object._dbid === 0 ? null : await findFurniture(object._dbid);
		if (piece === null || !mustLeave(piece)) kept.push(object);
	}
	await writeRoom(tableId, kept);
	await place(tableId, kept.map(object => object._dbid).filter(id => id !== 0));
});
export async function takeBack(piece) {
	if (piece.tableId !== null) await remove(piece.tableId, other => other.id === piece.id);
}
export const takeBackAll = (tableId, playerId) => remove(tableId, piece => piece.playerId === playerId);

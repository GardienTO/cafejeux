import { earnSugar } from '../../server/game/purses.mjs';
import { createTable, findTable, joinTable } from '../../server/game/tables.mjs';

/** Table ouverte à tous, dont ces joueurs sont déjà membres. */
export async function createTableOf(site, owner, { name = 'Ma table', games = [5], members = [] } = {}) {
	const { id: ownerId } = await site.player(owner);
	await earnSugar(ownerId, 30);
	const id = await createTable(ownerId, { name, description: '', games, acceptsEverybody: true });
	const addMember = async member => joinTable(await findTable(id), (await site.player(member)).id);
	for (const member of members) await addMember(member);
	return { id, addMember };
}

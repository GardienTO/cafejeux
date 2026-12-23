// Boutique, aux prix d'origine sauf si les administrateurs les ont changés, et ce que possède chaque joueur.
import * as db from '../core/db.mjs';
import { DRINKS, replaceDrink } from './drinks.mjs';
import { addFurniture } from './furniture.mjs';
import { earnSugar, spendCaps } from './purses.mjs';
import { prices } from './settings.mjs';
import list from '../resources/shop.json' with { type: 'json' };

/** Rayons ; les clés font partie des adresses d'origine. `isUnique` : s'achète une seule fois. */
export const SHELVES = {
	Sugar: { label: 'Sucres', isUnique: false },
	Color: { label: 'Encres', isUnique: true },
	Drink: { label: 'Boissons', isUnique: true },
	GameOption: { label: 'Options de jeux', isUnique: true },
	Furniture: { label: 'Meubles', isUnique: false },
};
/** Boissons offertes à tous. */
const FREE_DRINKS = [0, 1, 2];

/**
 * `target` : ce qu'obtient le joueur, id de la boisson, numéro de l'encre, clé de l'option, modèle du meuble ou nombre de sucres.
 * `isOnSale` : faux quand les administrateurs l'ont retiré.
 */
function adjust(item) {
	const changed = prices()[item.id];
	return {
		...item,
		price: changed ?? item.price,
		originalPrice: item.price,
		isOnSale: changed !== null,
		isUnique: SHELVES[item.type].isUnique,
		typeLabel: SHELVES[item.type].label,
	};
}
const ITEMS = new Map(list.map(item => [item.id, item]));
export const findItem = id => ITEMS.has(id) ? adjust(ITEMS.get(id)) : null;
/** Même ceux qui ne sont plus en vente. */
export const itemsOfType = type => list.filter(item => item.type === type).map(adjust);
export const furnitureItem = model => itemsOfType('Furniture').find(item => item.target === String(model)) ?? null;

const owns = async (playerId, item) => await db.count(
	'SELECT COUNT(*) FROM player_item WHERE player_id = :playerId AND item_id = :id', { playerId, id: item.id },
) > 0;
export const removeItem = (playerId, item) => db.run(
	'DELETE FROM player_item WHERE player_id = :playerId AND item_id = :id', { playerId, id: item.id },
);
export const itemsOf = async playerId => (await db.column(
	'SELECT item_id FROM player_item WHERE player_id = :playerId ORDER BY item_id', { playerId },
)).map(findItem).filter(Boolean);
const targetsOf = async (playerId, type) => (await itemsOf(playerId)).filter(item => item.type === type).map(item => item.target);

export async function drinksOf(playerId) {
	const ids = [...FREE_DRINKS, ...(await targetsOf(playerId, 'Drink')).map(Number)];
	return [...DRINKS.values()].filter(drink => ids.includes(drink.id));
}
/** 0 est l'encre de tous. */
export const inksOf = async playerId => [0, ...(await targetsOf(playerId, 'Color')).map(Number)].sort((a, b) => a - b);
export const gameOptionsOf = playerId => targetsOf(playerId, 'GameOption');

async function deliver(playerId, item) {
	if (item.isUnique) {
		await db.run('INSERT INTO player_item (player_id, item_id) VALUES (:playerId, :id) ON CONFLICT DO NOTHING', { playerId, id: item.id });
	}
	if (item.type === 'Sugar') await earnSugar(playerId, Number(item.target));
	else if (item.type === 'Furniture') await addFurniture(playerId, Number(item.target));
	// Servie tout de suite.
	else if (item.type === 'Drink') await replaceDrink(playerId, DRINKS.get(Number(item.target)));
}
/** « done », « owned » si le joueur l'a déjà, ou « no-caps ». */
export const sell = (playerId, item) => db.transaction(async () => {
	if (item.isUnique && await owns(playerId, item)) return 'owned';
	if (!await spendCaps(playerId, item.price)) return 'no-caps';
	await deliver(playerId, item);
	return 'done';
});
/** Faux si le joueur l'a déjà. */
export const offerItem = (playerId, item) => db.transaction(async () => {
	if (item.isUnique && await owns(playerId, item)) return false;
	await deliver(playerId, item);
	return true;
});

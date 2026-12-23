// Boutique, et « + de Sucres » : le site d'origine y vendait des sucres roux ; celui-ci en offre chaque jour, et ne demande jamais
// d'argent.
import { found } from '../core/http.mjs';
import { drinkOfDay } from '../game/drinks.mjs';
import { findPurse, hadDailyRound, takeRound } from '../game/purses.mjs';
import { setting } from '../game/settings.mjs';
import { SHELVES, findItem, itemsOf, itemsOfType, sell } from '../game/shop.mjs';

async function showBank(req, res, taken) {
	res.page('bank/show', {
		purse: await findPurse(req.player.id), amount: setting('daily_round'), available: !await hadDailyRound(req.player.id), taken,
	});
}
export const bank = (req, res) => showBank(req, res, false);
export async function takeDailyRound(req, res) { await showBank(req, res, await takeRound(req.player)); }

/** Le cadre. Une adresse comme shop?type=Drink demande aussi l'un de ses rayons. */
export async function home(req, res) {
	const type = req.query.text('type'), item = findItem(req.query.integer('item'));
	const isShelf = Object.hasOwn(SHELVES, type) || type === 'Goodies';
	res.page('shop/home', { part: item ? `shop/${item.id}` : isShelf ? `shop/type/${type}` : null, purse: await findPurse(req.player.id) });
}
const ownedIds = async playerId => (await itemsOf(playerId)).map(item => item.id);
export async function shelf(req, res) {
	const { type } = req.params;
	found(Object.hasOwn(SHELVES, type) || type === 'Goodies');
	res.page('shop/section', { type, items: itemsOfType(type).filter(item => item.isOnSale), owned: await ownedIds(req.player.id) });
}
function find(req) {
	const item = findItem(req.params.id);
	found(item?.isOnSale);
	return item;
}
export async function item(req, res) {
	const wanted = find(req);
	res.page('shop/item', {
		item: wanted, owned: (await ownedIds(req.player.id)).includes(wanted.id), purse: await findPurse(req.player.id),
	});
}
export async function buy(req, res) {
	const wanted = find(req);
	if (await sell(req.player.id, wanted) !== 'done') return res.load(`shop/${wanted.id}`);
	res.page('shop/bought', {
		item: wanted, purse: await findPurse(req.player.id), drink: wanted.type === 'Drink' ? await drinkOfDay(req.player.id) : null,
	});
}

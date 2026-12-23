// Prix de la boutique.
import { found } from '../../core/http.mjs';
import { prices, savePrices } from '../../game/settings.mjs';
import { SHELVES, itemsOfType } from '../../game/shop.mjs';
import { log } from '../../game/staff.mjs';
import { showPanel } from './panel.mjs';

const MAX_PRICE = 100_000;

const showShelf = (req, res, type, notes) => showPanel(req, res, 'shop', { type, shelves: SHELVES, items: itemsOfType(type) }, notes);
export async function show(req, res) {
	const type = req.query.text('type');
	await showShelf(req, res, Object.hasOwn(SHELVES, type) ? type : 'Color');
}
export async function save(req, res) {
	const { form } = req, { type } = req.params;
	found(Object.hasOwn(SHELVES, type));
	const isReset = form.has('reset'), changed = prices();
	for (const { id, originalPrice } of itemsOfType(type)) {
		const price = !isReset && form.hasInteger(`price_${id}`) ? Math.min(form.integer(`price_${id}`), MAX_PRICE) : originalPrice;
		delete changed[id];
		if (!isReset && !form.has(`sale_${id}`)) changed[id] = null;
		else if (price !== originalPrice) changed[id] = price;
	}
	await savePrices(changed);
	await log(req.player, `${isReset ? "a remis les prix d'origine" : 'a changé les prix'} du rayon « ${SHELVES[type].label} »`);
	await showShelf(req, res, type, { done: 'Le rayon est enregistré.' });
}

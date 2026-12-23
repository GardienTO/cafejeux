/** Filtres vus par les programmes : noms de leurs valeurs, dans l'ordre de leurs constructeurs. */
const FILTERS = {
	Blur: { blurX: 4, blurY: 4, quality: 1 },
	Glow: { color: 0xff0000, alpha: 1, blurX: 6, blurY: 6, strength: 2, quality: 1, inner: false, knockout: false },
	DropShadow: {
		distance: 4,
		angle: 45,
		color: 0,
		alpha: 1,
		blurX: 4,
		blurY: 4,
		strength: 1,
		quality: 1,
		inner: false,
		knockout: false,
		hideObject: false,
	},
	ColorMatrix: { matrix: [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0] },
};
const LIMITS = { alpha: 1, blurX: 255, blurY: 255, strength: 255, quality: 15 };

/** @return {Record<string, Function>} */
export function createFilterTypes() {
	return Object.fromEntries(
		Object.entries(FILTERS).map(([type, defaults]) => {
			function Filter(...values) {
				this.type = type;
				Object.entries(defaults).forEach(([name, value], i) => {
					this[name] = values[i] ?? value;
				});
			}
			Object.defineProperty(Filter.prototype, 'clone', {
				value() {
					return Object.assign(new Filter(), this);
				},
			});
			return [`${type}Filter`, Filter];
		}),
	);
}

/** Null si ce n'est pas un filtre. */
export function toFilter(object) {
	const defaults = FILTERS[object?.type];
	if (defaults === undefined) {
		return null;
	}
	const values = Object.entries(defaults).map(([name, value]) => {
		const given = object[name] ?? value;
		if (name === 'matrix') {
			return [name, value.map((number, i) => Number(given[i] ?? number))];
		}
		return [name, name in LIMITS ? Math.max(0, Math.min(LIMITS[name], Number(given) || 0)) : given];
	});
	return { type: object.type, ...Object.fromEntries(values) };
}

export function areSame(filters, others) {
	const isSame = (value, other) =>
		Array.isArray(value) ? value.every((number, i) => Object.is(number, other[i])) : Object.is(value, other);
	return (
		filters.length === others.length &&
		filters.every(
			(filter, i) =>
				filter.type === others[i].type && Object.keys(filter).every(name => isSame(filter[name], others[i][name])),
		)
	);
}

export function toFilterObject({ globals, create }, { type, ...values }) {
	return Object.assign(create(globals.flash.filters[`${type}Filter`]), structuredClone(values));
}

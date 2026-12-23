/**
 * Les places sont des matrices `[a, b, c, d, x, y]`, comme pour un canvas, et les longueurs sont en vingtièmes de
 * pixel, comme dans Flash. Les couleurs changent par `[rouge, vert, bleu, alpha, …]` : quatre facteurs, puis quatre
 * nombres à ajouter. Les limites sont `[gauche, droite, haut, bas]`, ou null s'il n'y a rien.
 */
export const IDENTITY = Object.freeze([1, 0, 0, 1, 0, 0]);
export const SAME_COLORS = Object.freeze([1, 1, 1, 1, 0, 0, 0, 0]);

export function isSameList(one, other) {
	return one === other || (one.length === other.length && one.every((value, i) => value === other[i]));
}

/** Place de `inner` à l'intérieur de `outer`. */
export function combine(outer, inner) {
	const [a, b, c, d, x, y] = outer;
	return [
		a * inner[0] + c * inner[1],
		b * inner[0] + d * inner[1],
		a * inner[2] + c * inner[3],
		b * inner[2] + d * inner[3],
		a * inner[4] + c * inner[5] + x,
		b * inner[4] + d * inner[5] + y,
	];
}

/** @return {number[]|null} null quand tout y est plat */
export function invert([a, b, c, d, x, y]) {
	const size = a * d - b * c;
	return size === 0 || !Number.isFinite(size)
		? null
		: [d / size, -b / size, -c / size, a / size, (c * y - d * x) / size, (b * x - a * y) / size];
}

export function toPoint([a, b, c, d, x, y], px, py) {
	return [a * px + c * py + x, b * px + d * py + y];
}

/** Agrandissement des longueurs à cette place. */
export function scaleOf([a, b, c, d]) {
	return Math.sqrt(Math.abs(a * d - b * c));
}

export function moveBounds(matrix, bounds) {
	if (bounds === null) {
		return null;
	}
	const [left, right, top, bottom] = bounds;
	const corners = [
		[left, top],
		[right, top],
		[left, bottom],
		[right, bottom],
	].map(([x, y]) => toPoint(matrix, x, y));
	const xs = corners.map(([x]) => x);
	const ys = corners.map(([, y]) => y);
	return [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
}

export function joinBounds(one, other) {
	if (one === null || other === null) {
		return one ?? other;
	}
	return [Math.min(one[0], other[0]), Math.max(one[1], other[1]), Math.min(one[2], other[2]), Math.max(one[3], other[3])];
}

export function combineColors(outer, inner) {
	if (outer === SAME_COLORS) {
		return inner;
	}
	if (inner === SAME_COLORS) {
		return outer;
	}
	return [0, 1, 2, 3, 4, 5, 6, 7].map(i => (i < 4 ? outer[i] * inner[i] : outer[i - 4] * inner[i] + outer[i]));
}

/** @param {number[]} color rouge, vert, bleu et alpha, de 0 à 255 */
export function applyColors(colors, color) {
	return color.map((value, i) => Math.max(0, Math.min(255, value * colors[i] + colors[i + 4])));
}

export function toCss([red, green, blue, alpha]) {
	return `rgba(${Math.round(red)}, ${Math.round(green)}, ${Math.round(blue)}, ${(alpha / 255).toFixed(4)})`;
}

export function mix(first, last, part) {
	return first.map((value, i) => value + (last[i] - value) * part);
}

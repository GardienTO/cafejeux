/**
 * Effets de Flash sur les pixels d'une image. Un filtre est un objet simple, `{ type: "Blur" | "Glow" | "DropShadow" |
 * "ColorMatrix", … }`, avec les noms des classes d'origine.
 */

/** Lumière que personne ne peut voir. */
const FAINT = 0.001;

/** Distance en pixels jusqu'où un filtre peut dessiner : horizontale et verticale. */
export function marginOf(filter, scale) {
	if (filter.type === 'ColorMatrix') {
		return [0, 0];
	}
	const passes = Math.max(1, Math.min(15, Math.round(filter.quality)));
	const distance = filter.type === 'DropShadow' ? Math.abs(filter.distance) * scale : 0;
	const reach = blur => Math.ceil(Math.max(0, blur * scale - 1) / 2) * passes + Math.ceil(distance) + 1;
	return [reach(filter.blurX), reach(filter.blurY)];
}

/**
 * @param {ImageData} image modifiée sur place
 * @param {number} scale pixels de l'image par pixel de l'animation
 */
export function applyFilter(image, filter, scale) {
	switch (filter.type) {
		case 'Blur':
			blurColors(image, filter, scale);
			break;
		case 'Glow':
			glow(image, filter, scale, 0, 0);
			break;
		case 'DropShadow': {
			const angle = (filter.angle * Math.PI) / 180;
			const distance = filter.distance * scale;
			glow(image, filter, scale, Math.round(Math.cos(angle) * distance), Math.round(Math.sin(angle) * distance));
			break;
		}
		case 'ColorMatrix':
			changeColors(image.data, filter.matrix);
			break;
	}
}

function changeColors(pixels, m) {
	const canFill = m[15] !== 0 || m[16] !== 0 || m[17] !== 0 || m[19] > 0;
	for (let i = 0; i < pixels.length; i += 4) {
		const alpha = pixels[i + 3];
		if (alpha === 0 && !canFill) {
			continue;
		}
		const red = pixels[i];
		const green = pixels[i + 1];
		const blue = pixels[i + 2];
		pixels[i] = m[0] * red + m[1] * green + m[2] * blue + m[3] * alpha + m[4];
		pixels[i + 1] = m[5] * red + m[6] * green + m[7] * blue + m[8] * alpha + m[9];
		pixels[i + 2] = m[10] * red + m[11] * green + m[12] * blue + m[13] * alpha + m[14];
		pixels[i + 3] = m[15] * red + m[16] * green + m[17] * blue + m[18] * alpha + m[19];
	}
}

function blurColors({ data, width, height }, { blurX, blurY, quality }, scale) {
	const count = width * height;
	const planes = [0, 1, 2, 3].map(channel => borrow(channel, count));
	const [red, green, blue, alpha] = planes;
	for (let i = 0, j = 0; i < count; i++, j += 4) {
		// Les pixels transparents ne doivent pas donner leur couleur aux autres.
		const part = data[j + 3] / 255;
		red[i] = data[j] * part;
		green[i] = data[j + 1] * part;
		blue[i] = data[j + 2] * part;
		alpha[i] = data[j + 3];
	}
	const size = { width, height, blurX: blurX * scale, blurY: blurY * scale, quality };
	planes.forEach(plane => blur(plane, size));
	for (let i = 0, j = 0; i < count; i++, j += 4) {
		const part = alpha[i] > 0 ? 255 / alpha[i] : 0;
		data[j] = red[i] * part;
		data[j + 1] = green[i] * part;
		data[j + 2] = blue[i] * part;
		data[j + 3] = alpha[i];
	}
}

function glow({ data, width, height }, filter, scale, dx, dy) {
	const { color, alpha, blurX, blurY, strength, quality, inner, knockout, hideObject } = filter;
	const count = width * height;
	const light = borrow(0, count).fill(inner ? 1 : 0);
	for (let y = Math.max(0, dy); y < Math.min(height, height + dy); y++) {
		for (let x = Math.max(0, dx); x < Math.min(width, width + dx); x++) {
			const value = data[((y - dy) * width + x - dx) * 4 + 3] / 255;
			light[y * width + x] = inner ? 1 - value : value;
		}
	}
	blur(light, { width, height, blurX: blurX * scale, blurY: blurY * scale, quality });
	const [red, green, blue] = [(color >> 16) & 255, (color >> 8) & 255, color & 255];
	const isKept = !knockout && !hideObject;
	const faintest = FAINT / Math.max(FAINT, strength * alpha);
	for (let i = 0, j = 0; i < count; i++, j += 4) {
		// La plupart des pixels sont loin des bords : ils ne changent pas.
		if (isKept && (light[i] < faintest || data[j + 3] === (inner ? 0 : 255))) {
			continue;
		}
		const source = data[j + 3] / 255;
		let shown = Math.min(1, light[i] * strength) * alpha;
		let kept = source;
		if (inner) {
			shown *= source;
			kept = knockout || hideObject ? 0 : source * (1 - (source > 0 ? shown / source : 0));
		} else if (knockout) {
			shown *= 1 - source;
			kept = 0;
		} else if (hideObject) {
			kept = 0;
		} else {
			shown *= 1 - source;
		}
		const total = shown + kept;
		if (total <= 0) {
			data[j + 3] = 0;
			continue;
		}
		data[j] = (red * shown + data[j] * kept) / total;
		data[j + 1] = (green * shown + data[j + 1] * kept) / total;
		data[j + 2] = (blue * shown + data[j + 2] * kept) / total;
		data[j + 3] = total * 255;
	}
}

/** Listes réutilisées : un jeu peut faire cent effets par seconde. */
const lists = [];
/** Places dans ces listes ; les quatre premières sont pour les couleurs. */
const [SMALL, SPARE, SUMS] = [4, 5, 6];

/** @return {Float32Array} garde le contenu de la dernière fois */
function borrow(place, length) {
	if (lists[place] === undefined || lists[place].length < length) {
		lists[place] = new Float32Array(length);
	}
	return lists[place].subarray(0, length);
}

/** Un flou cache les détails : un grand est fait sur une image plus petite, où il couvre encore ce nombre de pixels. */
const ENOUGH_PIXELS = 8;

/** Vrai si une partie de l'image donne les mêmes pixels que l'image entière. */
export function isLocal({ type, blurX, blurY }, scale) {
	return type === 'ColorMatrix' || Math.max(blurX, blurY) * scale < 2 * ENOUGH_PIXELS;
}

/** Remplace chaque pixel par la moyenne de ses voisins, autant de fois que le dit la qualité. */
function blur(plane, { width, height, blurX, blurY, quality }) {
	const [kx, ky] = [blurX, blurY].map(size => Math.max(1, Math.floor(size / ENOUGH_PIXELS)));
	if (kx === 1 && ky === 1) {
		blurAll(plane, width, height, blurX, blurY, quality);
		return;
	}
	const [columns, rows] = [Math.ceil(width / kx), Math.ceil(height / ky)];
	const small = borrow(SMALL, columns * rows).fill(0);
	for (let y = 0; y < height; y++) {
		const row = Math.floor(y / ky) * columns;
		for (let column = 0, x = 0; column < columns; column++) {
			let sum = 0;
			for (const end = Math.min(width, x + kx); x < end; x++) {
				sum += plane[y * width + x];
			}
			small[row + column] += sum;
		}
	}
	for (let i = 0; i < small.length; i++) {
		small[i] /= kx * ky;
	}
	blurAll(small, columns, rows, blurX / kx, blurY / ky, quality);
	enlarge(small, columns, rows, plane, width, height, kx, ky);
}

function enlarge(small, columns, rows, plane, width, height, kx, ky) {
	for (let y = 0; y < height; y++) {
		const v = Math.max(0, Math.min(rows - 1, (y + 0.5) / ky - 0.5));
		const top = Math.floor(v) * columns;
		const bottom = Math.min(rows - 1, Math.floor(v) + 1) * columns;
		const down = v - Math.floor(v);
		for (let x = 0; x < width; x++) {
			const u = Math.max(0, Math.min(columns - 1, (x + 0.5) / kx - 0.5));
			const left = Math.floor(u);
			const right = Math.min(columns - 1, left + 1);
			const across = u - left;
			plane[y * width + x] =
				(small[top + left] * (1 - across) + small[top + right] * across) * (1 - down) +
				(small[bottom + left] * (1 - across) + small[bottom + right] * across) * down;
		}
	}
}

function blurAll(plane, width, height, blurX, blurY, quality) {
	let [from, to] = [plane, borrow(SPARE, plane.length)];
	for (let pass = Math.max(1, Math.min(15, Math.round(quality))); pass > 0; pass--) {
		if (blurX > 1) {
			blurRows(from, to, width, height, blurX);
			[from, to] = [to, from];
		}
		if (blurY > 1) {
			blurColumns(from, to, width, height, blurY);
			[from, to] = [to, from];
		}
	}
	if (from !== plane) {
		plane.set(from);
	}
}

/** Les voisins des deux bouts ne comptent qu'en partie quand la taille n'est pas impaire. */
function reachOf(size) {
	const half = (size - 1) / 2;
	return [Math.floor(half), half - Math.floor(half)];
}

function blurRows(from, to, width, height, size) {
	const [whole, part] = reachOf(size);
	for (let start = 0; start < width * height; start += width) {
		let sum = 0;
		for (let x = 0; x <= whole && x < width; x++) {
			sum += from[start + x];
		}
		for (let x = 0; x < width; x++) {
			const after = x + whole + 1 < width ? from[start + x + whole + 1] : 0;
			const before = x - whole - 1 >= 0 ? from[start + x - whole - 1] : 0;
			to[start + x] = (sum + part * (before + after)) / size;
			sum += after - (x - whole >= 0 ? from[start + x - whole] : 0);
		}
	}
}

/** Dans l'ordre de la mémoire, bien plus vite que colonne par colonne. */
function blurColumns(from, to, width, height, size) {
	const [whole, part] = reachOf(size);
	const sums = borrow(SUMS, width).fill(0);
	for (let y = 0; y <= whole && y < height; y++) {
		for (let x = 0; x < width; x++) {
			sums[x] += from[y * width + x];
		}
	}
	for (let y = 0; y < height; y++) {
		const [row, after, before, last] = [y, y + whole + 1, y - whole - 1, y - whole].map(line => line * width);
		const [hasAfter, hasBefore, hasLast] = [y + whole + 1 < height, before >= 0, last >= 0];
		for (let x = 0; x < width; x++) {
			const next = hasAfter ? from[after + x] : 0;
			to[row + x] = (sums[x] + part * ((hasBefore ? from[before + x] : 0) + next)) / size;
			sums[x] += next - (hasLast ? from[last + x] : 0);
		}
	}
}

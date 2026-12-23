import { IDENTITY, SAME_COLORS, applyColors, invert, joinBounds, mix, scaleOf, toCss, toPoint } from './geometry.js';
import { platform } from './platform.js';

/** Moitié du carré où les dégradés sont décrits. */
const GRADIENT = 16384;
const PIXEL = 20;

let scratch = null;

/** Contexte qui ne sert qu'à interroger des tracés. */
function measure() {
	scratch ??= platform.createCanvas(1, 1).getContext('2d');
	return scratch;
}

/** Dessin qui ne change jamais : couleurs, dégradés et images dans des contours, et lignes. */
export class Drawing {
	#layers;

	/**
	 * @param {{bounds: number[], layers: object[]}} symbol
	 * @param {Map<string, Picture>} pictures
	 */
	constructor({ bounds, layers }, pictures) {
		this.bounds = bounds;
		this.#layers = layers.map(layer => new Layer(layer, pictures));
	}

	/** La transformation du contexte est déjà `matrix`. */
	draw(context, matrix, colors) {
		this.#layers.forEach(layer => layer.draw(context, matrix, colors));
	}

	contains(x, y) {
		// Plus rapide que de regarder les contours. Les lignes les plus fines peuvent dépasser un peu.
		const [left, right, top, bottom] = this.bounds;
		if (x < left - PIXEL || x > right + PIXEL || y < top - PIXEL || y > bottom + PIXEL) {
			return false;
		}
		return this.#layers.some(layer => layer.contains(x, y));
	}

	/** Rien n'en recouvre une autre partie. */
	get isSimple() {
		return this.#layers.length === 1;
	}

	get outline() {
		return this.#layers.length === 1 ? this.#layers[0].outline : null;
	}
}

class Layer {
	#source;
	#path = null;
	#pictures;
	#oval = null;
	#ovalFill = null;
	#isWhole = null;
	#pattern = { canvas: null, style: null };

	constructor(layer, pictures) {
		this.#source = layer;
		this.#pictures = pictures;
	}

	get #outline() {
		this.#path ??= new Path2D(this.#source.path);
		return this.#path;
	}

	get outline() {
		return this.#source.fill === undefined ? null : this.#outline;
	}

	draw(context, matrix, colors) {
		const { fill, line } = this.#source;
		if (line !== undefined) {
			this.#prepareLine(context, matrix);
			context.strokeStyle = toStyle(context, line, colors);
			context.stroke(this.#outline);
		} else if (fill.image === undefined) {
			if (fill.gradient === 'radial' && !isRound(fill.matrix)) {
				this.#drawOval(context, fill, colors);
				return;
			}
			context.fillStyle = toStyle(context, fill, colors);
			context.fill(this.#outline, 'evenodd');
		} else {
			this.#drawPicture(context, matrix, fill, colors);
		}
	}

	contains(x, y) {
		const context = measure();
		if (this.#source.line === undefined) {
			return context.isPointInPath(this.#outline, x, y, 'evenodd');
		}
		this.#prepareLine(context, [0.05, 0, 0, 0.05, 0, 0]);
		return context.isPointInStroke(this.#outline, x, y);
	}

	/** Une ligne ne fait jamais moins d'un pixel. */
	#prepareLine(context, matrix) {
		const { width, cap, join, limit } = this.#source.line;
		const scale = scaleOf(matrix);
		context.lineWidth = Math.max(width, scale > 0 ? 1 / scale : 0);
		context.lineCap = cap ?? 'round';
		context.lineJoin = join ?? 'round';
		context.miterLimit = limit ?? 3;
	}

	/** Un canvas n'a que des dégradés ronds : celui-ci est fait dans son propre repère. */
	#drawOval(context, fill, colors) {
		const back = invert(fill.matrix);
		if (back === null) {
			return;
		}
		if (this.#oval === null) {
			this.#oval = new Path2D();
			this.#oval.addPath(this.#outline, toDomMatrix(back));
		}
		context.save();
		context.transform(...fill.matrix);
		this.#ovalFill ??= { ...fill, matrix: IDENTITY };
		context.fillStyle = toStyle(context, this.#ovalFill, colors);
		context.fill(this.#oval, 'evenodd');
		context.restore();
	}

	#drawPicture(context, place, { image, matrix, isRepeated, isSmooth }, colors) {
		const picture = this.#pictures.get(String(image));
		if (picture === undefined) {
			return;
		}
		context.save();
		context.imageSmoothingEnabled = isSmooth;
		context.globalAlpha *= Math.max(0, Math.min(1, colors[3]));
		const canvas = picture.tinted(colors);
		this.#isWhole ??= !isRepeated && this.#isEdgeOf(picture, matrix);
		if (this.#isWhole) {
			const box = isSmooth ? null : findPixels(picture, matrix, place);
			if (box === null) {
				context.transform(...matrix);
				context.drawImage(canvas, 0, 0);
			} else {
				context.setTransform(1, 0, 0, 1, 0, 0);
				context.drawImage(canvas, ...box);
			}
		} else {
			if (this.#pattern.canvas !== canvas) {
				this.#pattern = { canvas, style: context.createPattern(canvas, isRepeated ? 'repeat' : 'no-repeat') };
				this.#pattern.style.setTransform(toDomMatrix(matrix));
			}
			context.fillStyle = this.#pattern.style;
			context.fill(this.#outline, 'evenodd');
		}
		context.restore();
	}

	/** Le contour n'est que le bord de l'image. */
	#isEdgeOf({ width, height }, matrix) {
		const [x, y] = toPoint(matrix, 0, 0);
		const [right, bottom] = toPoint(matrix, width, height);
		const numbers = this.#source.path.match(/-?[\d.]+/g).map(Number);
		return (
			!this.#source.path.includes('Q') &&
			numbers.length === 10 &&
			numbers.every((value, i) => (i % 2 === 0 ? [x, right] : [y, bottom]).some(edge => Math.abs(edge - value) <= 20))
		);
	}
}

/**
 * Place d'une image en pixels entiers, ou null si elle est tournée. Sans cela, une fine ligne se verrait entre deux
 * images côte à côte.
 *
 * @return {number[]|null} gauche, haut, largeur et hauteur
 */
function findPixels({ width, height }, matrix, place) {
	const isStraight = ([a, b, c, d]) => a > 0 && d > 0 && b === 0 && c === 0;
	if (!isStraight(matrix) || !isStraight(place)) {
		return null;
	}
	// Certaines images de 300 pixels n'en font que 299,95 : la suivante est après 300.
	const sizeOf = length => {
		const whole = Math.round(length / 20) * 20;
		return Math.abs(length - whole) < 1.5 ? whole : length;
	};
	const [left, top] = toPoint(place, matrix[4], matrix[5]);
	const [right, bottom] = toPoint(place, matrix[4] + sizeOf(width * matrix[0]), matrix[5] + sizeOf(height * matrix[3]));
	const box = [left, top, right, bottom].map(Math.round);
	return [box[0], box[1], box[2] - box[0], box[3] - box[1]];
}

/** Dessin qui se change en un autre. */
export class Morph {
	#symbol;
	#pictures;
	#steps = new Map();

	constructor(symbol, pictures) {
		this.#symbol = symbol;
		this.#pictures = pictures;
	}

	/** @param {number} ratio de 0 à 65535 */
	at(ratio) {
		if (!this.#steps.has(ratio)) {
			this.#steps.set(ratio, this.#build(ratio / 65535));
		}
		return this.#steps.get(ratio);
	}

	#build(part) {
		const between = style =>
			Object.fromEntries(
				Object.entries(style).flatMap(([key, value]) => {
					const last = style[`final${key[0].toUpperCase()}${key.slice(1)}`];
					if (key.startsWith('final')) {
						return [];
					}
					if (last === undefined) {
						return [[key, value]];
					}
					if (key === 'stops') {
						return [
							[
								key,
								value.map(([place, color], i) => [
									place + (last[i][0] - place) * part,
									mix(color, last[i][1], part),
								]),
							],
						];
					}
					return [[key, Array.isArray(value) ? mix(value, last, part) : value + (last - value) * part]];
				}),
			);
		return new Drawing(
			{
				bounds: mix(this.#symbol.bounds, this.#symbol.finalBounds, part),
				layers: this.#symbol.layers.map(({ path, finalPath, fill, line }) => ({
					...(fill === undefined ? { line: between(line) } : { fill: between(fill) }),
					path: mixPaths(path, finalPath, part),
				})),
			},
			this.#pictures,
		);
	}
}

function mixPaths(first, last, part) {
	const numbers = last.match(/-?[\d.]+/g) ?? [];
	let i = 0;
	return first.replace(/-?[\d.]+/g, value => {
		const mixed = Number(value) + (Number(numbers[i++]) - Number(value)) * part;
		return String(Math.round(mixed * 100) / 100);
	});
}

export class Picture {
	#tints = new Map();

	constructor(canvas) {
		this.canvas = canvas;
		this.width = canvas.width;
		this.height = canvas.height;
	}

	/** L'opacité n'est pas appliquée : voir globalAlpha. */
	tinted(colors) {
		const isSame = [0, 1, 2].every(i => colors[i] === 1) && [4, 5, 6, 7].every(i => colors[i] === 0);
		if (isSame) {
			return this.canvas;
		}
		const key = colors
			.filter((_, i) => i !== 3)
			.map(value => value.toFixed(3))
			.join();
		if (!this.#tints.has(key)) {
			// Une couleur qui change à chaque image ne doit pas remplir la mémoire.
			if (this.#tints.size > 20) {
				this.#tints.clear();
			}
			const canvas = platform.createCanvas(this.width, this.height);
			canvas.getContext('2d', { willReadFrequently: true });
			this.#tints.set(key, { canvas, old: [0, this.width, 0, this.height] });
		}
		const known = this.#tints.get(key);
		if (known.old !== null) {
			const [left, right, top, bottom] = known.old;
			const place = [left, top, right - left, bottom - top];
			const context = known.canvas.getContext('2d');
			context.clearRect(...place);
			context.drawImage(this.canvas, ...place, ...place);
			tint(context, ...place, [...colors.slice(0, 3), 1, ...colors.slice(4)]);
			known.old = null;
		}
		return known.canvas;
	}

	/** @param {number[]} box pixels changés */
	changed(box) {
		this.#tints.forEach(known => {
			known.old = joinBounds(known.old, box);
		});
	}
}

export function tint(context, x, y, width, height, colors) {
	if (width <= 0 || height <= 0) {
		return;
	}
	const data = context.getImageData(x, y, width, height);
	const pixels = data.data;
	const [red, green, blue, alpha, moreRed, moreGreen, moreBlue, moreAlpha] = colors;
	for (let i = 0; i < pixels.length; i += 4) {
		if (pixels[i + 3] > 0) {
			pixels[i] = pixels[i] * red + moreRed;
			pixels[i + 1] = pixels[i + 1] * green + moreGreen;
			pixels[i + 2] = pixels[i + 2] * blue + moreBlue;
			pixels[i + 3] = pixels[i + 3] * alpha + moreAlpha;
		}
	}
	context.putImageData(data, x, y);
}

function isRound([a, b, c, d]) {
	const close = (one, other) => Math.abs(one - other) <= 0.001 * Math.max(Math.abs(one), Math.abs(other), 1e-6);
	return (close(a, d) && close(b, -c)) || (close(a, -d) && close(b, c));
}

function toStyle(context, fill, colors) {
	if (fill.color !== undefined) {
		fill.css ??= toCss(fill.color);
		return colors === SAME_COLORS ? fill.css : toCss(applyColors(colors, fill.color));
	}
	if (colors === SAME_COLORS) {
		fill.style ??= createGradient(context, fill, colors);
		return fill.style;
	}
	return createGradient(context, fill, colors);
}

function createGradient(context, fill, colors) {
	const { matrix, stops, focus } = fill;
	const [x, y] = toPoint(matrix, 0, 0);
	let gradient;
	if (fill.gradient === 'radial') {
		const radius = GRADIENT * Math.hypot(matrix[0], matrix[1]);
		const [fx, fy] = toPoint(matrix, GRADIENT * (focus ?? 0), 0);
		gradient = context.createRadialGradient(fx, fy, 0, x, y, radius);
	} else {
		// Les couleurs suivent des lignes qui ne sont pas toujours à angle droit avec la direction du dégradé.
		const [nx, ny] = [matrix[3], -matrix[2]];
		const size = nx * nx + ny * ny;
		const length = size === 0 ? 0 : (GRADIENT * (matrix[0] * nx + matrix[1] * ny)) / size;
		gradient = context.createLinearGradient(x - nx * length, y - ny * length, x + nx * length, y + ny * length);
	}
	stops.forEach(([place, color]) =>
		gradient.addColorStop(
			Math.max(0, Math.min(1, place)),
			toCss(colors === SAME_COLORS ? color : applyColors(colors, color)),
		),
	);
	return gradient;
}

function toDomMatrix([a, b, c, d, e, f]) {
	return new DOMMatrix([a, b, c, d, e, f]);
}

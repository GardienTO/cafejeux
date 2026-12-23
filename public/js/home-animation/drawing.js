export const WIDTH = 230;
export const HEIGHT = 200;

/** Pixels du canvas pour un pixel de l'animation : net sur les écrans denses. */
export const SCALE = Math.min(Math.ceil(globalThis.devicePixelRatio || 1), 2);

const css = ([red, green, blue, opacity]) => `rgba(${red}, ${green}, ${blue}, ${opacity})`;

/** Formes préparées à leur premier usage, puis gardées. */
const prepared = new WeakMap();

function prepare(context, shape) {
	let style;
	if (shape.stops) {
		const [x, y, ...end] = shape.line ?? shape.circle;
		style = shape.line ? context.createLinearGradient(x, y, ...end) : context.createRadialGradient(x, y, 0, x, y, ...end);
		shape.stops.forEach(([offset, color]) => style.addColorStop(offset, css(color)));
	} else {
		style = css(shape.fill ?? shape.stroke);
	}
	return { path: new Path2D(shape.path), style };
}

/** Peint un dessin de art.js. */
export function paint(context, drawing) {
	for (const shape of drawing) {
		if (!prepared.has(shape)) {
			prepared.set(shape, prepare(context, shape));
		}
		const { path, style } = prepared.get(shape);
		if (shape.stroke) {
			context.lineWidth = 1;
			context.lineCap = 'round';
			context.lineJoin = 'round';
			context.strokeStyle = style;
			context.stroke(path);
			continue;
		}
		context.save();
		context.transform(...(shape.transform ?? [1, 0, 0, 1, 0, 0]));
		context.fillStyle = style;
		context.fill(path, 'evenodd');
		context.restore();
	}
}

export function place(context, { x, y, angle = 0, size = 1, mirror = 1, opacity = 1 }, draw) {
	context.save();
	context.translate(x, y);
	context.rotate(angle);
	context.scale(size * mirror, size);
	context.globalAlpha *= opacity;
	draw();
	context.restore();
}

export function recolor(drawing, change) {
	const convert = ([red, green, blue, opacity]) => {
		const levels = change([red, green, blue]).map(level => Math.round(Math.min(Math.max(level, 0), 255)));
		return [...levels, opacity];
	};
	return drawing.map(shape => ({
		...shape,
		...(shape.fill && { fill: convert(shape.fill) }),
		...(shape.stroke && { stroke: convert(shape.stroke) }),
		...(shape.stops && { stops: shape.stops.map(([offset, color]) => [offset, convert(color)]) }),
	}));
}

export function createLayer(width = WIDTH, height = HEIGHT) {
	const canvas = document.createElement('canvas');
	canvas.width = width * SCALE;
	canvas.height = height * SCALE;
	const layer = canvas.getContext('2d', { willReadFrequently: true });
	layer.scale(SCALE, SCALE);
	return layer;
}

export function clear(layer) {
	layer.clearRect(0, 0, layer.canvas.width, layer.canvas.height);
}

export function drawLayer(context, layer) {
	context.drawImage(layer.canvas, 0, 0, layer.canvas.width / SCALE, layer.canvas.height / SCALE);
}

export function loadImage(name) {
	const image = new Image();
	image.src = new URL(`../../img/home-animation/${name}`, import.meta.url).href;
	return image;
}

export function drawImage(context, image, x, y, width, height) {
	if (image.complete && image.naturalWidth > 0) {
		context.imageSmoothingEnabled = false;
		context.drawImage(image, x, y, width, height);
		context.imageSmoothingEnabled = true;
	}
}

/** Moyenne de chaque valeur avec ses voisines sur un axe ; les deux bouts comptent pour moitié. */
function blurAxis(source, target, lines, length, lineStep, step, radius) {
	const sums = new Float32Array(length + 1);
	for (let line = 0; line < lines; line += 1) {
		const start = line * lineStep;
		for (let i = 0; i < length; i += 1) {
			sums[i + 1] = sums[i] + source[start + i * step];
		}
		for (let i = 0; i < length; i += 1) {
			const first = i - radius;
			const last = i + radius;
			let sum = sums[Math.min(last, length - 1) + 1] - sums[Math.max(first, 0)];
			sum -= first >= 0 ? source[start + first * step] / 2 : 0;
			sum -= last < length ? source[start + last * step] / 2 : 0;
			target[start + i * step] = sum / (2 * radius);
		}
	}
}

/**
 * Filtre lumineux de Flash : rend un calque avec le contour flouté d'un autre, sans ce dernier. Avec `inside`, la
 * lumière va du contour vers l'intérieur.
 */
export function glow(layer, { blur, strength, color, inside = false }) {
	const { width, height } = layer.canvas;
	const image = layer.getImageData(0, 0, width, height);
	const pixels = image.data;
	const size = width * height;
	const opacity = new Float32Array(size);
	for (let i = 0; i < size; i += 1) {
		opacity[i] = pixels[i * 4 + 3] / 255;
	}
	const radius = (blur * SCALE) / 2;
	const rows = new Float32Array(size);
	const blurred = new Float32Array(size);
	blurAxis(opacity, rows, height, width, width, 1, radius);
	blurAxis(rows, blurred, width, height, 1, width, radius);
	for (let i = 0; i < size; i += 1) {
		const level = Math.min((inside ? 1 - blurred[i] : blurred[i]) * strength, 1);
		pixels[i * 4] = color[0];
		pixels[i * 4 + 1] = color[1];
		pixels[i * 4 + 2] = color[2];
		pixels[i * 4 + 3] = 255 * level * (inside ? opacity[i] : 1);
	}
	const result = createLayer(width / SCALE, height / SCALE);
	result.putImageData(image, 0, 0);
	return result;
}

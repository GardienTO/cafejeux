import { Picture, tint } from './drawings.js';
import { applyFilter } from './filters.js';
import { joinBounds, moveBounds } from './geometry.js';
import { platform } from './platform.js';
import { Surface, reachOf } from './renderer.js';
import { forReading } from './spares.js';

const MAX_CHANGES = 16;
/** Les lignes les plus fines peuvent dépasser un peu. */
const EDGE = 2;

export class Bitmap {
	viewers = new Set();
	#pixels = null;
	/** Derniers endroits changés, en pixels. */
	#changes = [];

	constructor(width, height, isTransparent, color) {
		const canvas = platform.createCanvas(width, height);
		this.context = canvas.getContext('2d', { willReadFrequently: true });
		this.picture = new Picture(canvas);
		this.width = width;
		this.height = height;
		this.isTransparent = isTransparent;
		this.fill(0, 0, width, height, color);
	}

	free() {
		this.picture = null;
		this.context = null;
		this.#pixels = null;
		this.viewers.forEach(node => node.touch());
	}

	#changed(x = 0, y = 0, width = this.width, height = this.height) {
		const [left, top] = [Math.max(0, x), Math.max(0, y)];
		const [right, bottom] = [Math.min(this.width, x + width), Math.min(this.height, y + height)];
		if (right <= left || bottom <= top) {
			return;
		}
		if (this.#pixels !== null) {
			const { data } = this.context.getImageData(left, top, right - left, bottom - top);
			for (let line = top; line < bottom; line++) {
				const start = (line - top) * (right - left) * 4;
				this.#pixels.set(data.subarray(start, start + (right - left) * 4), (line * this.width + left) * 4);
			}
		}
		const box = [left, right, top, bottom];
		this.#changes.push(box);
		if (this.#changes.length > MAX_CHANGES) {
			this.#changes.shift();
		}
		this.picture.changed(box);
		this.viewers.forEach(node => node.touch());
	}

	/** Ce que couvrent les derniers changements, null s'ils sont oubliés. */
	lastChanges(count) {
		return count > this.#changes.length ? null : this.#changes.slice(-count).reduce(joinBounds, null);
	}

	/** @return {number} alpha, rouge, vert et bleu, sur 32 bits */
	read(x, y) {
		[x, y] = [Math.trunc(x), Math.trunc(y)];
		if (!(x >= 0 && y >= 0 && x < this.width && y < this.height)) {
			return 0;
		}
		this.#pixels ??= this.context.getImageData(0, 0, this.width, this.height).data;
		const i = (y * this.width + x) * 4;
		return (this.#pixels[i + 3] << 24) | (this.#pixels[i] << 16) | (this.#pixels[i + 1] << 8) | this.#pixels[i + 2];
	}

	fill(x, y, width, height, color) {
		const alpha = this.isTransparent ? color >>> 24 : 255;
		this.context.setTransform(1, 0, 0, 1, 0, 0);
		this.context.clearRect(x, y, width, height);
		this.context.fillStyle = `rgba(${(color >> 16) & 255}, ${(color >> 8) & 255}, ${color & 255}, ${alpha / 255})`;
		this.context.fillRect(x, y, width, height);
		this.#changed(x, y, width, height);
	}

	/**
	 * @param {number[]} matrix
	 * @param {string|null} operation voir globalCompositeOperation
	 * @param {number[]|null} limit x, y, largeur, hauteur
	 */
	draw(source, matrix, colors, operation, limit, isSmooth) {
		const { context } = this;
		const region = this.#findRegion(source, matrix, limit);
		if (region === null) {
			return;
		}
		const [left, top, width, height] = region;
		const canvas = operation === null ? context.canvas : forReading.take(width, height);
		const [dx, dy] = operation === null ? [0, 0] : [-left, -top];
		const surface = new Surface(canvas, [0.05, 0, 0, 0.05, dx, dy]);
		surface.context.save();
		surface.context.setTransform(1, 0, 0, 1, dx, dy);
		if (limit !== null) {
			surface.context.beginPath();
			surface.context.rect(...limit);
			surface.context.clip();
		}
		const [a, b, c, d, x, y] = matrix;
		if (source instanceof Bitmap) {
			if (source.picture !== null) {
				surface.context.setTransform(a, b, c, d, x + dx, y + dy);
				surface.context.imageSmoothingEnabled = isSmooth;
				surface.context.globalAlpha = Math.max(0, Math.min(1, colors[3]));
				surface.context.drawImage(source.picture.tinted(colors), 0, 0);
			}
		} else {
			surface.drawInside(source, [a / 20, b / 20, c / 20, d / 20, x + dx, y + dy], colors);
		}
		surface.context.restore();
		if (operation !== null) {
			context.save();
			context.setTransform(1, 0, 0, 1, 0, 0);
			context.globalCompositeOperation = operation;
			context.drawImage(canvas, 0, 0, width, height, left, top, width, height);
			context.restore();
			forReading.give(canvas);
		}
		this.#changed(...region);
	}

	/** @return {number[]|null} x, y, largeur et hauteur de ce que `source` peut changer */
	#findRegion(source, [a, b, c, d, x, y], limit) {
		const bounds =
			source instanceof Bitmap
				? moveBounds([a, b, c, d, x, y], [0, source.width, 0, source.height])
				: reachOf(source, [a / 20, b / 20, c / 20, d / 20, x, y], 1);
		if (bounds === null) {
			return null;
		}
		const [fromX, fromY, width, height] = limit ?? [0, 0, this.width, this.height];
		const left = Math.max(0, fromX, Math.floor(bounds[0]) - EDGE);
		const right = Math.min(this.width, fromX + width, Math.ceil(bounds[1]) + EDGE);
		const top = Math.max(0, fromY, Math.floor(bounds[2]) - EDGE);
		const bottom = Math.min(this.height, fromY + height, Math.ceil(bounds[3]) + EDGE);
		return right > left && bottom > top ? [left, top, right - left, bottom - top] : null;
	}

	filter(source, [x, y, width, height], [toX, toY], filter) {
		if (source.context === null || width <= 0 || height <= 0) {
			return;
		}
		const image = source.context.getImageData(x, y, width, height);
		applyFilter(image, filter, 1);
		this.context.putImageData(image, toX, toY);
		this.#changed(toX, toY, width, height);
	}

	replace(image) {
		this.context.putImageData(image, 0, 0);
		this.#changed();
	}

	tint([x, y, width, height], colors) {
		tint(this.context, x, y, width, height, colors);
		this.#changed(x, y, width, height);
	}
}

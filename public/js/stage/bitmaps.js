import { Picture, tint } from './drawings.js';
import { applyFilter } from './filters.js';
import { platform } from './platform.js';
import { Surface } from './renderer.js';

export class Bitmap {
	viewers = new Set();
	#pixels = null;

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

	#changed() {
		this.#pixels = null;
		this.picture.forgetTints();
		this.viewers.forEach(node => node.touch());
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
		this.#changed();
	}

	/**
	 * @param {number[]} matrix
	 * @param {string|null} operation voir globalCompositeOperation
	 * @param {number[]|null} limit x, y, largeur, hauteur
	 */
	draw(source, matrix, colors, operation, limit, isSmooth) {
		const { context } = this;
		const canvas = operation === null ? context.canvas : platform.createCanvas(this.width, this.height);
		const surface = new Surface(canvas, [0.05, 0, 0, 0.05, 0, 0]);
		surface.context.save();
		surface.context.setTransform(1, 0, 0, 1, 0, 0);
		if (limit !== null) {
			surface.context.beginPath();
			surface.context.rect(...limit);
			surface.context.clip();
		}
		if (source instanceof Bitmap) {
			if (source.picture !== null) {
				surface.context.setTransform(...matrix);
				surface.context.imageSmoothingEnabled = isSmooth;
				surface.context.globalAlpha = Math.max(0, Math.min(1, colors[3]));
				surface.context.drawImage(source.picture.tinted(colors), 0, 0);
			}
		} else {
			const [a, b, c, d, x, y] = matrix;
			surface.drawInside(source, [a / 20, b / 20, c / 20, d / 20, x, y], colors);
		}
		surface.context.restore();
		if (operation !== null) {
			context.save();
			context.setTransform(1, 0, 0, 1, 0, 0);
			context.globalCompositeOperation = operation;
			context.drawImage(canvas, 0, 0);
			context.restore();
		}
		this.#changed();
	}

	filter(source, [x, y, width, height], [toX, toY], filter) {
		if (source.context === null || width <= 0 || height <= 0) {
			return;
		}
		const image = source.context.getImageData(x, y, width, height);
		applyFilter(image, filter, 1);
		this.context.putImageData(image, toX, toY);
		this.#changed();
	}

	replace(image) {
		this.context.putImageData(image, 0, 0);
		this.#changed();
	}

	tint([x, y, width, height], colors) {
		tint(this.context, x, y, width, height, colors);
		this.#changed();
	}
}

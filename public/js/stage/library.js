import { Drawing, Morph, Picture } from './drawings.js';
import { ButtonNode, Clip, DrawingNode, MorphNode } from './nodes.js';
import { platform } from './platform.js';
import { Font, TextNode } from './texts.js';

const known = new Map();

export class Library {
	#symbols;
	#fonts;
	#pictures;
	#drawings = new Map();

	/**
	 * @param {(language: Language) => Function[]} code ce qu'exporte code.js
	 * @param {Map<string, Picture>} pictures
	 */
	constructor(animation, code, pictures) {
		this.details = animation.details;
		this.frames = animation.frames;
		this.code = code;
		this.#symbols = animation.symbols;
		this.#fonts = new Map(Object.entries(animation.fonts).map(([id, font]) => [id, new Font(font)]));
		this.#pictures = pictures;
		this.names = new Map(Object.entries(animation.details.exports).map(([name, id]) => [id, name]));
	}

	/** @return {Promise<Library>} */
	static load(folder) {
		if (!known.has(folder)) {
			const library = Library.#load(folder);
			known.set(folder, library);
			library.catch(() => known.delete(folder));
		}
		return known.get(folder);
	}

	static async #load(folder) {
		const [animation, { default: code }] = await Promise.all([
			platform.loadJson(`${folder}/animation.json`),
			platform.loadModule(`${folder}/code.js`),
		]);
		return new Library(animation, code, await loadPictures(folder, animation.images));
	}

	find(name) {
		return this.details.exports[name];
	}

	create(stage, id) {
		const symbol = this.#symbols[id];
		switch (symbol?.type) {
			case 'shape':
				return new DrawingNode(
					stage,
					this.#draw(id, () => new Drawing(symbol, this.#pictures)),
				);
			case 'morph':
				return new MorphNode(
					stage,
					this.#draw(id, () => new Morph(symbol, this.#pictures)),
				);
			case 'sprite': {
				const clip = new Clip(stage, this, symbol.frames);
				clip.symbolName = this.names.get(id);
				return clip;
			}
			case 'button':
				return new ButtonNode(stage, this, symbol);
			case 'field':
				return new TextNode(stage, symbol, this.#fonts.get(String(symbol.font)) ?? new Font({ name: '_sans' }));
			default:
				return null;
		}
	}

	#draw(id, build) {
		if (!this.#drawings.has(id)) {
			this.#drawings.set(id, build());
		}
		return this.#drawings.get(id);
	}
}

async function loadPictures(folder, images) {
	const entries = Object.entries(images);
	const needsSheet = entries.some(([, { place, mask }]) => place !== undefined || mask !== undefined);
	const sheet = needsSheet ? await platform.loadImage(`${folder}/images.png`) : null;
	const pictures = entries.map(async ([id, { width, height, place, mask, file }]) => {
		const canvas = platform.createCanvas(width, height);
		const context = canvas.getContext('2d');
		const cut = ([x, y]) => context.drawImage(sheet, x, y, width, height, 0, 0, width, height);
		if (file === undefined) {
			cut(place);
		} else {
			context.drawImage(await platform.loadImage(`${folder}/${file}`), 0, 0);
			if (mask !== undefined) {
				context.globalCompositeOperation = 'destination-in';
				cut(mask);
				context.globalCompositeOperation = 'source-over';
			}
		}
		return [id, new Picture(canvas)];
	});
	return new Map(await Promise.all(pictures));
}

import { SAME_COLORS, applyColors, toCss } from './geometry.js';
import { Node } from './nodes.js';
import { platform } from './platform.js';

/** Unité des contours des lettres, pour une taille d'un pixel. */
const EM = 20480 / 20;
const GUTTER = 40;

let scratch = null;

/** Lettres d'une police : celles du fichier d'origine, ou à défaut celles de l'ordinateur. */
export class Font {
	#outlines = new Map();
	#line = null;

	constructor({ name, isBold, isItalic, letters, ascent, descent }) {
		this.#set({ name, isBold, isItalic, letters, ascent, descent });
	}

	#set(details) {
		Object.assign(this, details);
	}

	/** @return {{ascent: number, descent: number}} pour une taille d'un pixel */
	measureLine(isEmbedded) {
		if (isEmbedded && this.ascent !== undefined) {
			return this;
		}
		if (this.#line === null) {
			const { fontBoundingBoxAscent: ascent, fontBoundingBoxDescent: descent } = this.#prepare('x');
			this.#line =
				ascent === undefined ? { ascent: 0.93, descent: 0.22 } : { ascent: ascent / 100, descent: descent / 100 };
		}
		return this.#line;
	}

	measure(text, isEmbedded) {
		if (!isEmbedded) {
			return this.#prepare(text).width / 100;
		}
		return [...text].reduce((sum, letter) => sum + (this.letters[letter]?.advance ?? 0), 0);
	}

	#prepare(text) {
		scratch ??= platform.createCanvas(1, 1).getContext('2d');
		scratch.font = this.toCss(100);
		return scratch.measureText(text);
	}

	toCss(size) {
		const family = this.name.startsWith('_') ? '' : `"${this.name}", `;
		return `${this.isItalic ? 'italic ' : ''}${this.isBold ? 'bold ' : ''}${size}px ${family}Arial, sans-serif`;
	}

	draw(context, text, x, y, size, isEmbedded) {
		context.save();
		context.translate(x, y);
		if (isEmbedded) {
			context.scale(size / EM, size / EM);
			for (const letter of text) {
				const outline = this.#outline(letter);
				if (outline !== null) {
					context.fill(outline, 'evenodd');
					context.translate(this.letters[letter].advance * EM * 20, 0);
				}
			}
		} else {
			context.font = this.toCss(size * 20);
			context.textBaseline = 'alphabetic';
			context.fillText(text, 0, 0);
		}
		context.restore();
	}

	#outline(letter) {
		if (!this.#outlines.has(letter)) {
			const path = this.letters[letter]?.path;
			this.#outlines.set(letter, path === undefined ? null : new Path2D(path));
		}
		return this.#outlines.get(letter);
	}
}

export class TextNode extends Node {
	#text = '';
	#lines = null;

	constructor(stage, field, font) {
		super(stage);
		this.field = { ...field };
		this.font = font;
		this.#text = field.text ?? '';
	}

	get bounds() {
		return this.field.bounds;
	}

	get text() {
		return this.#text;
	}

	set text(text) {
		if (text !== this.#text) {
			this.#text = text;
			this.#lines = null;
			this.touch();
		}
	}

	change(details) {
		Object.assign(this.field, details);
		this.#lines = null;
		this.touch();
	}

	containsPoint(x, y) {
		const [left, right, top, bottom] = this.bounds;
		const [px, py] = this.toInside(x, y);
		return px >= left && px < right && py >= top && py < bottom;
	}

	/** Variable montrée par ce texte, donnée par son chemin depuis le clip autour. */
	followVariable() {
		if (this.field.variable === undefined || this.parent?.face == null) {
			return;
		}
		const path = this.field.variable.split('.');
		const name = path.pop();
		const owner = path.reduce((object, key) => object?.[key], this.parent.face);
		if (owner === undefined || owner === null) {
			return;
		}
		if (owner[name] === undefined) {
			owner[name] = this.#text;
		} else {
			this.text = this.stage.language.toText(owner[name]);
		}
	}

	get #lineHeight() {
		const { ascent, descent } = this.font.measureLine(this.field.isEmbedded);
		return (ascent + descent) * this.field.size;
	}

	get textHeight() {
		return this.#text === '' ? 0 : this.lines.length * (this.#lineHeight + (this.field.leading ?? 0));
	}

	get textWidth() {
		return Math.max(0, ...this.lines.map(({ width }) => width / 20));
	}

	/** @return {{text: string, width: number}[]} */
	get lines() {
		this.#lines ??= this.#split();
		return this.#lines;
	}

	#split() {
		const { isEmbedded, size, hasWordWrap, isMultiline, isPassword } = this.field;
		const room = this.bounds[1] - this.bounds[0] - GUTTER * 2;
		const measure = text => this.font.measure(text, isEmbedded) * size * 20;
		const text = isPassword ? '*'.repeat(this.#text.length) : this.#text;
		const paragraphs = text.split(/\r\n|\r|\n/);
		const lines = [];
		for (const paragraph of isMultiline || hasWordWrap ? paragraphs : [paragraphs.join('')]) {
			let line = '';
			for (const word of hasWordWrap ? paragraph.split(/(?<= )/) : [paragraph]) {
				if (line !== '' && measure((line + word).trimEnd()) > room) {
					lines.push(line.trimEnd());
					line = '';
				}
				line += word;
			}
			lines.push(line);
		}
		return lines.map(line => ({ text: line, width: measure(line) }));
	}

	paint(context, matrix, colors) {
		const { size, color, align, isEmbedded, leading } = this.field;
		const [left, right, top, bottom] = this.bounds;
		const { ascent } = this.font.measureLine(isEmbedded);
		context.fillStyle = toCss(colors === SAME_COLORS ? color : applyColors(colors, color));
		this.lines.forEach(({ text, width }, i) => {
			const y = top + GUTTER + i * (this.#lineHeight + (leading ?? 0)) * 20;
			if (y >= bottom) {
				return;
			}
			const start =
				{
					center: (left + right - width) / 2,
					right: right - GUTTER - width,
				}[align] ?? left + GUTTER;
			this.font.draw(context, text, Math.max(start, left + GUTTER), y + ascent * size * 20, size, isEmbedded);
		});
	}
}

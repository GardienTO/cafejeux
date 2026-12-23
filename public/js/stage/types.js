import { Bitmap } from './bitmaps.js';
import { createFilterTypes, toFilter } from './effects.js';
import { NODE, createColor, createFaces } from './faces.js';
import { SAME_COLORS } from './geometry.js';
import { BUILD, amount, hide } from './language.js';
import { XmlDocument } from './xml.js';

export const BITMAP = Symbol('bitmap');

/** Remplit l'objet global d'une scène : types et fonctions attendus par les programmes. */
export function defineTypes(stage) {
	const { globals } = stage.language;
	Object.assign(globals, defineBasics(stage), defineTools(stage), createFaces(stage), {
		Color: createColor(stage),
		flash: definePackages(stage),
	});
}

/**
 * Trie comme Flash : autour de la première valeur, puis les deux côtés de même. La façon compte quand des valeurs ne se
 * comparent pas : deux meubles qui ne se cachent pas sont « égaux », quoi qu'il y ait entre eux. Le programme des
 * salles les trie jusqu'à ce que rien ne bouge ; le tri des navigateurs s'arrête aussitôt, avec des chaises devant la
 * table qui devrait les cacher.
 */
function sortLikeFlash(list, compare) {
	const swap = (a, b) => {
		[list[a], list[b]] = [list[b], list[a]];
	};
	const parts = [[0, list.length - 1]];
	while (parts.length > 0) {
		const [first, last] = parts.pop();
		if (first >= last) {
			continue;
		}
		const middle = list[first];
		let left = first + 1;
		let right = last;
		while (true) {
			while (left < right && compare(middle, list[left]) > 0) {
				left++;
			}
			while (right > first && !(compare(middle, list[right]) > 0)) {
				right--;
			}
			if (left >= right) {
				break;
			}
			swap(left, right);
		}
		swap(first, right);
		parts.push([right + 1, last], [first, right - 1]);
	}
	return list;
}

function defineBasics({ language, random }) {
	const { prototypes, toText } = language;
	const borrow = (target, source, names) => names.forEach(name => hide(target, name, source[name]));

	borrow(prototypes.array, Array.prototype, ['push', 'pop', 'shift', 'unshift', 'splice', 'slice', 'concat', 'reverse']);
	hide(prototypes.array, 'join', function join(separator) {
		return this.map(toText).join(separator === undefined ? ',' : toText(separator));
	});
	hide(prototypes.array, 'toString', function toString() {
		return this.map(toText).join(',');
	});
	hide(prototypes.array, 'sort', function sort(compare) {
		return sortLikeFlash(
			this,
			typeof compare === 'function'
				? (a, b) => Number(compare(a, b))
				: (a, b) => (toText(a) < toText(b) ? -1 : Number(toText(a) > toText(b))),
		);
	});
	borrow(prototypes.string, String.prototype, [
		'charAt',
		'charCodeAt',
		'indexOf',
		'lastIndexOf',
		'slice',
		'substring',
		'substr',
		'toLowerCase',
		'toUpperCase',
		'concat',
		'toString',
		'valueOf',
	]);
	hide(prototypes.string, 'split', function split(separator, limit) {
		return separator === undefined ? [String(this)] : this.split(toText(separator), limit);
	});
	borrow(prototypes.number, Number.prototype, ['valueOf']);
	hide(prototypes.number, 'toString', function toString(base) {
		return base === undefined || base === 10 ? toText(Number(this)) : Number(this).toString(base);
	});
	borrow(prototypes.boolean, Boolean.prototype, ['toString', 'valueOf']);

	function FlashObject(value) {
		return value;
	}
	FlashObject[BUILD] = () => ({});
	FlashObject.registerClass = (name, type) => language.classes.set(name, type);

	function FlashArray(...values) {
		return FlashArray[BUILD](...values);
	}
	FlashArray[BUILD] = (...values) =>
		values.length === 1 && typeof values[0] === 'number' ? new Array(Math.max(0, Math.trunc(values[0]))) : values;
	FlashArray.prototype = prototypes.array;

	function FlashString(value) {
		return toText(value);
	}
	FlashString[BUILD] = toText;
	FlashString.prototype = prototypes.string;
	FlashString.fromCharCode = String.fromCharCode;

	function FlashNumber(value) {
		return Number(amount(value));
	}
	FlashNumber[BUILD] = FlashNumber;
	FlashNumber.prototype = prototypes.number;
	['NaN', 'POSITIVE_INFINITY', 'NEGATIVE_INFINITY', 'MAX_VALUE', 'MIN_VALUE'].forEach(name => {
		FlashNumber[name] = Number[name];
	});

	function FlashBoolean(value) {
		return Boolean(value);
	}
	FlashBoolean[BUILD] = Boolean;
	FlashBoolean.prototype = prototypes.boolean;

	class FlashDate extends Date {}
	FlashDate[BUILD] = (...values) => (values.length === 0 ? new FlashDate() : new FlashDate(...values));

	const FlashMath = {};
	for (const name of Object.getOwnPropertyNames(Math)) {
		const member = Math[name];
		FlashMath[name] = typeof member === 'function' ? (...values) => member(...values.map(amount)) : member;
	}
	FlashMath.random = random;

	return {
		Object: FlashObject,
		Array: FlashArray,
		String: FlashString,
		Number: FlashNumber,
		Boolean: FlashBoolean,
		Date: FlashDate,
		Math: FlashMath,
		Function,
		isNaN: value => Number.isNaN(FlashNumber(value)),
		isFinite: value => Number.isFinite(FlashNumber(value)),
		parseInt: (text, base) => parseInt(toText(text), base),
		parseFloat: text => parseFloat(toText(text)),
		escape: text =>
			encodeURIComponent(toText(text)).replace(
				/[-_.!~*'()]/g,
				character => `%${character.charCodeAt(0).toString(16).toUpperCase()}`,
			),
		unescape(text) {
			try {
				return decodeURIComponent(toText(text));
			} catch {
				return unescape(toText(text));
			}
		},
		/** Seul le premier des drapeaux d'origine compte ici. */
		ASSetPropFlags(object, names, flags) {
			const list = typeof names === 'string' ? names.split(',') : (names ?? Object.keys(object));
			list.filter(name => Object.hasOwn(object, name)).forEach(name => {
				Object.defineProperty(object, name, { enumerable: (flags & 1) === 0 });
			});
		},
	};
}

function defineTools(stage) {
	const { language } = stage;

	function LoadVars() {}
	Object.entries({
		addRequestHeader(name, value) {
			hide(this, 'headers', { ...this.headers, [name]: value });
		},
		decode(text) {
			new URLSearchParams(text).forEach((value, name) => {
				this[name] = value;
			});
		},
		toString() {
			const own = Object.entries(this).filter(([, value]) => typeof value !== 'function');
			return new URLSearchParams(own.map(([name, value]) => [name, language.toText(value)])).toString();
		},
		sendAndLoad(url, target, method) {
			const body = this.toString();
			stage
				.request(url, { method: method === 'GET' ? 'GET' : 'POST', body, headers: this.headers })
				.then(({ status, text }) =>
					stage.interrupt(() => {
						language.call(target, 'onHTTPStatus', status);
						language.call(target, 'onData', text ?? undefined);
					}),
				);
			return true;
		},
		/** La réponse remplacerait la page. */
		send(url, target) {
			const body = this.toString();
			stage.host.openUrl?.(body === '' ? url : `${url}?${body}`, target);
			return true;
		},
	}).forEach(([name, method]) => hide(LoadVars.prototype, name, method));

	function MovieClipLoader() {
		hide(this, 'listeners', [this]);
	}
	hide(MovieClipLoader.prototype, 'addListener', function addListener(listener) {
		this.listeners.push(listener);
	});
	hide(MovieClipLoader.prototype, 'loadClip', function loadClip(url, target) {
		const tell = (name, ...values) => this.listeners.forEach(one => language.call(one, name, target, ...values));
		stage.loadInto(target[NODE], url, tell);
		return true;
	});
	hide(MovieClipLoader.prototype, 'unloadClip', target => target?.[NODE]?.replaceWith(stage.root.library, [{}]));

	function ContextMenu(callback) {
		this.onSelect = callback;
		this.customItems = [];
	}
	hide(ContextMenu.prototype, 'hideBuiltInItems', () => {});
	function ContextMenuItem(caption, onSelect, separatorBefore, enabled, visible) {
		Object.assign(this, {
			caption,
			onSelect,
			separatorBefore: separatorBefore === true,
			enabled: enabled !== false,
			visible: visible !== false,
		});
	}

	function TextFormat(font, size, color) {
		Object.assign(this, { font, size, color });
	}
	function XML(text) {
		return Object.setPrototypeOf(new XmlDocument(text), XML.prototype);
	}
	XML.prototype = Object.create(XmlDocument.prototype);
	XML[BUILD] = XML;

	return {
		ContextMenu,
		ContextMenuItem,
		Key: Object.assign(stage.keyboard.face, {
			BACKSPACE: 8,
			TAB: 9,
			ENTER: 13,
			SHIFT: 16,
			CONTROL: 17,
			CAPSLOCK: 20,
			ESCAPE: 27,
			SPACE: 32,
			PGUP: 33,
			PGDN: 34,
			END: 35,
			HOME: 36,
			LEFT: 37,
			UP: 38,
			RIGHT: 39,
			DOWN: 40,
			INSERT: 45,
			DELETEKEY: 46,
		}),
		LoadVars,
		Mouse: stage.pointer.face,
		MovieClipLoader,
		SharedObject: { getLocal: name => stage.openStore(name) },
		Stage: { width: stage.width, height: stage.height, align: '', scaleMode: 'noScale', addListener: () => {} },
		System: { security: { allowDomain: () => true }, capabilities: {} },
		TextFormat,
		XML,
		clearInterval: id => stage.clearTimer(id),
		clearTimeout: id => stage.clearTimer(id),
		getTimer: language.getTime,
		setInterval: (...values) => stage.addTimer(true, ...values),
		setTimeout: (...values) => stage.addTimer(false, ...values),
	};
}

/** Ce que Flash 8 a ajouté, en paquets. */
function definePackages(stage) {
	const { language } = stage;

	function Matrix(a = 1, b = 0, c = 0, d = 1, tx = 0, ty = 0) {
		Object.assign(this, { a, b, c, d, tx, ty });
	}
	const methods = {
		concat({ a, b, c, d, tx, ty }) {
			const old = { ...this };
			this.a = old.a * a + old.b * c;
			this.b = old.a * b + old.b * d;
			this.c = old.c * a + old.d * c;
			this.d = old.c * b + old.d * d;
			this.tx = old.tx * a + old.ty * c + tx;
			this.ty = old.tx * b + old.ty * d + ty;
		},
		translate(x, y) {
			this.tx += x;
			this.ty += y;
		},
		scale(x, y) {
			methods.concat.call(this, new Matrix(x, 0, 0, y));
		},
		rotate(angle) {
			methods.concat.call(this, new Matrix(Math.cos(angle), Math.sin(angle), -Math.sin(angle), Math.cos(angle)));
		},
		clone() {
			return new Matrix(this.a, this.b, this.c, this.d, this.tx, this.ty);
		},
	};
	Object.entries(methods).forEach(([name, method]) => hide(Matrix.prototype, name, method));

	function Point(x = 0, y = 0) {
		Object.assign(this, { x, y });
	}
	function Rectangle(x = 0, y = 0, width = 0, height = 0) {
		Object.assign(this, { x, y, width, height });
	}
	hide(Rectangle.prototype, 'clone', function clone() {
		return new Rectangle(this.x, this.y, this.width, this.height);
	});
	const COLORS = [
		'redMultiplier',
		'greenMultiplier',
		'blueMultiplier',
		'alphaMultiplier',
		'redOffset',
		'greenOffset',
		'blueOffset',
		'alphaOffset',
	];
	function ColorTransform(...values) {
		COLORS.forEach((name, i) => {
			this[name] = values[i] ?? SAME_COLORS[i];
		});
	}
	const toColors = transform =>
		transform === undefined || transform === null ? SAME_COLORS : COLORS.map(name => transform[name]);
	const toArea = ({ x, y, width, height }) => [x, y, width, height].map(Math.trunc);

	const ExternalInterface = {
		available: true,
		call: (name, ...values) => stage.host.call?.(name, ...values) ?? null,
		addCallback(name, instance, method) {
			stage.callbacks.set(name, (...values) => stage.interrupt(() => method?.apply(instance, values)));
			return true;
		},
	};
	return {
		display: { BitmapData: createBitmapType(stage, { Rectangle, toColors, toArea }) },
		external: { ExternalInterface },
		filters: createFilterTypes(language),
		geom: { ColorTransform, Matrix, Point, Rectangle },
	};
}

function createBitmapType(stage, { Rectangle, toColors, toArea }) {
	const OPERATIONS = {
		erase: 'destination-out',
		add: 'lighter',
		multiply: 'multiply',
		screen: 'screen',
		overlay: 'overlay',
		hardlight: 'hard-light',
		lighten: 'lighten',
		darken: 'darken',
		difference: 'difference',
	};

	function BitmapData(width, height, isTransparent = true, color = 0xffffffff) {
		const [w, h] = [Math.trunc(width), Math.trunc(height)];
		if (w >= 1 && h >= 1 && w <= 2880 && h <= 2880) {
			hide(this, BITMAP, new Bitmap(w, h, isTransparent !== false, color));
		}
	}
	const read = (name, get) =>
		Object.defineProperty(BitmapData.prototype, name, {
			configurable: true,
			get() {
				const bitmap = this[BITMAP];
				return bitmap?.picture ? get(bitmap) : undefined;
			},
			set() {},
		});
	read('width', bitmap => bitmap.width);
	read('height', bitmap => bitmap.height);
	read('transparent', bitmap => bitmap.isTransparent);
	read('rectangle', bitmap => new Rectangle(0, 0, bitmap.width, bitmap.height));
	Object.entries({
		getPixel32: (bitmap, x, y) => bitmap.read(x, y),
		fillRect: (bitmap, area, color) => bitmap.fill(...toArea(area), color),
		draw(bitmap, source, place, transform, mode, area, isSmooth) {
			const from = source?.[NODE] ?? source?.[BITMAP];
			if (from === undefined) {
				return;
			}
			const matrix =
				place === undefined || place === null
					? [1, 0, 0, 1, 0, 0]
					: [place.a, place.b, place.c, place.d, place.tx, place.ty];
			const limit = area === undefined || area === null ? null : toArea(area);
			bitmap.draw(from, matrix, toColors(transform), OPERATIONS[mode] ?? null, limit, isSmooth === true);
		},
		applyFilter(bitmap, source, area, point, filter) {
			const [from, effect] = [source?.[BITMAP], toFilter(filter)];
			if (from !== undefined && effect !== null) {
				bitmap.filter(from, toArea(area), [Math.trunc(point.x), Math.trunc(point.y)], effect);
			}
			return 0;
		},
		colorTransform: (bitmap, area, transform) => bitmap.tint(toArea(area), toColors(transform)),
		dispose: bitmap => bitmap.free(),
		clone(bitmap) {
			const copy = new BitmapData(bitmap.width, bitmap.height, bitmap.isTransparent, 0);
			copy[BITMAP].draw(bitmap, [1, 0, 0, 1, 0, 0], SAME_COLORS, null, null, false);
			return copy;
		},
	}).forEach(([name, method]) =>
		hide(BitmapData.prototype, name, function apply(...values) {
			const bitmap = this?.[BITMAP];
			return bitmap?.picture ? method(bitmap, ...values) : undefined;
		}),
	);
	return BitmapData;
}

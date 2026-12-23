import { moveBounds } from './geometry.js';
import { areSame, toFilter, toFilterObject } from './effects.js';
import { Clip, ImageNode } from './nodes.js';
import { TextNode } from './texts.js';

/** Clé du nœud montré par une face. */
export const NODE = Symbol('node');

const MAX_DEPTH = 2130690045;

/**
 * Ce que les programmes voient des nœuds : MovieClip, TextField et Button.
 *
 * @return {{MovieClip: Function, TextField: Function, Button: Function}}
 */
export function createFaces(stage) {
	const { language } = stage;
	const toNumber = value => (value === undefined || value === null || value === '' ? NaN : Number(value));
	const toTwips = value => Math.trunc(value * 20);

	/** Propriétés qui existent tant que le nœud est sur la scène. */
	const define = (type, properties) =>
		Object.entries(properties).forEach(([name, { read, write }]) => {
			Object.defineProperty(type.prototype, name, {
				configurable: true,
				get() {
					const node = this[NODE];
					return node === undefined || node.isRemoved ? undefined : read(node);
				},
				set(value) {
					const node = this[NODE];
					if (node !== undefined && !node.isRemoved) {
						write?.(node, value);
					}
				},
			});
		});
	const number = (read, change) => ({
		read,
		write(node, value) {
			const wanted = toNumber(value);
			if (Number.isFinite(wanted)) {
				change(node, wanted);
			}
		},
	});
	const addMethods = (type, methods) =>
		Object.entries(methods).forEach(([name, method]) => {
			Object.defineProperty(type.prototype, name, {
				configurable: true,
				writable: true,
				value(...values) {
					const node = this?.[NODE];
					return node === undefined || node.isRemoved ? undefined : method(node, ...values);
				},
			});
		});

	const size = first => node => {
		const bounds = moveBounds(node.matrix, node.bounds);
		return bounds === null ? 0 : Math.round(bounds[first + 1] - bounds[first]) / 20;
	};
	const common = {
		_x: number(
			node => node.matrix[4] / 20,
			(node, x) => node.setPosition(toTwips(x), node.matrix[5]),
		),
		_y: number(
			node => node.matrix[5] / 20,
			(node, y) => node.setPosition(node.matrix[4], toTwips(y)),
		),
		_xscale: number(
			node => node.turn.scaleX * 100,
			(node, value) => node.setTurn({ scaleX: value / 100 }),
		),
		_yscale: number(
			node => node.turn.scaleY * 100,
			(node, value) => node.setTurn({ scaleY: value / 100 }),
		),
		_rotation: number(
			node => {
				const angle = (node.turn.rotation * 180) / Math.PI;
				return Math.round(angle * 1e10) / 1e10;
			},
			(node, value) => {
				const angle = value % 360;
				const near = angle > 180 ? angle - 360 : angle < -180 ? angle + 360 : angle;
				node.setTurn({ rotation: (near * Math.PI) / 180 });
			},
		),
		// L'opacité d'origine est un nombre de 256es.
		_alpha: number(
			node => node.colors[3] * 100,
			(node, value) => {
				node.colors = node.colors.map((factor, i) => (i === 3 ? Math.trunc(value * 2.56) / 256 : factor));
				node.isMovedByProgram = true;
			},
		),
		_visible: {
			read: node => node.isVisible,
			write(node, value) {
				const isVisible = Boolean(value);
				if (isVisible !== node.isVisible) {
					node.isVisible = isVisible;
					node.parent?.touch();
				}
			},
		},
		_width: number(size(0), (node, value) => resize(node, value, 'scaleX', 0)),
		_height: number(size(2), (node, value) => resize(node, value, 'scaleY', 2)),
		_name: {
			read: node => node.name,
			write(node, name) {
				node.name = String(name);
			},
		},
		_parent: { read: node => node.parent?.face ?? undefined },
		_root: { read: () => stage.root.face },
		_xmouse: { read: node => node.toInside(stage.pointer.x, stage.pointer.y)[0] / 20 },
		_ymouse: { read: node => node.toInside(stage.pointer.x, stage.pointer.y)[1] / 20 },
		filters: {
			read: node => node.filters.map(filter => toFilterObject(language, filter)),
			write(node, list) {
				const filters = Array.isArray(list) ? list.map(toFilter).filter(filter => filter !== null) : [];
				node.isMovedByProgram = true;
				// Beaucoup de programmes redonnent les mêmes à chaque image.
				if (!areSame(filters, node.filters)) {
					node.filters = filters;
					node.parent?.touch();
				}
			},
		},
		blendMode: {
			read: node => node.blendMode,
			write(node, mode) {
				const blendMode = typeof mode === 'string' ? mode : 'normal';
				if (blendMode !== node.blendMode) {
					node.blendMode = blendMode;
					node.parent?.touch();
				}
			},
		},
	};

	function MovieClip() {}
	function TextField() {}
	function Button() {}
	[MovieClip, TextField, Button].forEach(type => define(type, common));

	define(MovieClip, {
		_currentframe: { read: node => node.frame },
		_totalframes: { read: node => node.frames.length },
	});
	const attach = (parent, node, name, depth, values) => {
		parent.add(node, depth);
		return stage.start(node, String(name), { isByProgram: true, values }).face;
	};
	const toDepth = depth => {
		const wanted = Math.trunc(toNumber(depth));
		return Number.isFinite(wanted) ? Math.min(wanted, MAX_DEPTH) : 0;
	};
	addMethods(MovieClip, {
		attachMovie(node, symbol, name, depth, values) {
			const child = node.library.create(stage, node.library.find(symbol));
			return child === null ? undefined : attach(node, child, name, toDepth(depth), values);
		},
		createEmptyMovieClip: (node, name, depth) => attach(node, new Clip(stage, node.library), name, toDepth(depth)),
		createTextField(node, name, depth, x, y, width, height) {
			const child = new TextNode(
				stage,
				{
					bounds: [0, width * 20, 0, height * 20],
					size: 12,
					color: [0, 0, 0, 255],
					isReadOnly: true,
					isSelectable: true,
				},
				stage.defaultFont,
			);
			child.matrix = [1, 0, 0, 1, toTwips(x), toTwips(y)];
			return attach(node, child, name, toDepth(depth));
		},
		attachBitmap(node, bitmap, depth, _, isSmooth) {
			const image = stage.bitmapOf(bitmap);
			if (image?.picture) {
				node.add(new ImageNode(stage, image, isSmooth === true), toDepth(depth));
			}
		},
		/** Les clips ajoutés par une image restent. */
		removeMovieClip(node) {
			if (node.depth >= 0 && node.parent !== null) {
				node.parent.remove(node);
			}
		},
		getDepth: node => node.depth,
		swapDepths(node, target) {
			const depth = target?.[NODE] === undefined ? toDepth(target) : target[NODE].depth;
			node.parent?.swap(node, depth);
		},
		play(node) {
			node.isPlaying = true;
		},
		stop(node) {
			node.isPlaying = false;
		},
		gotoAndPlay: (node, frame) => node.go(frame, true),
		gotoAndStop: (node, frame) => node.go(frame, false),
		nextFrame: node => node.go(Math.min(node.frame + 1, node.frames.length), false),
		prevFrame: node => node.go(Math.max(node.frame - 1, 1), false),
		setMask: (node, mask) => node.setMask(mask?.[NODE] ?? null),
		hitTest: (node, x, y) => node.containsPoint(toTwips(x), toTwips(y)),
	});

	define(TextField, {
		text: {
			read: node => node.text,
			write(node, value) {
				node.text = language.toText(value);
			},
		},
		textColor: number(
			({ field: { color } }) => (color[0] << 16) | (color[1] << 8) | color[2],
			(node, value) => node.change({ color: [(value >> 16) & 255, (value >> 8) & 255, value & 255, 255] }),
		),
		textHeight: { read: node => node.textHeight },
		textWidth: { read: node => node.textWidth },
		selectable: {
			read: node => node.field.isSelectable,
			write(node, value) {
				node.field.isSelectable = Boolean(value);
			},
		},
	});
	addMethods(TextField, {
		removeTextField(node) {
			node.parent.remove(node);
		},
		getTextFormat: ({ field, font }) => language.create(language.globals.TextFormat, font.name, field.size),
		setNewTextFormat: (node, format) => node.change({ size: language.get(format, 'size') ?? node.field.size }),
	});
	return { MovieClip, TextField, Button };
}

function resize(node, value, scale, first) {
	const { bounds } = node;
	const length = bounds === null ? 0 : (bounds[first + 1] - bounds[first]) / 20;
	node.setTurn({ [scale]: length === 0 ? 0 : value / length });
}

export function createColor(stage) {
	function Color(target) {
		this.target = target;
	}
	const change = (color, colors) => {
		const node = color.target?.[NODE];
		if (node !== undefined && !node.isRemoved) {
			node.colors = colors(node.colors);
			node.isMovedByProgram = true;
		}
	};
	Object.assign(Color.prototype, {
		/** Facteurs sur 100 ; ce qui n'est pas donné ne change pas. */
		setTransform(values) {
			const get = name => stage.language.get(values, name);
			change(this, colors => [
				...['ra', 'ga', 'ba', 'aa'].map((name, i) => (get(name) === undefined ? colors[i] : get(name) / 100)),
				...['rb', 'gb', 'bb', 'ab'].map((name, i) => get(name) ?? colors[i + 4]),
			]);
		},
	});
	return Color;
}

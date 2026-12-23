import { areSame } from './effects.js';
import { IDENTITY, SAME_COLORS, combine, invert, isSameList, joinBounds, moveBounds, toPoint } from './geometry.js';
import { canReveal, isClear } from './looks.js';

/** Ce que montrent les images est sous ce qu'ajoutent les programmes. */
const FRAME_DEPTH = -16384;

/**
 * Élément de l'arbre affiché. Les programmes ne voient jamais les nœuds, mais la « face » de ceux qu'ils peuvent
 * changer (faces.js). Ils redonnent souvent les mêmes valeurs à chaque image : seul un vrai changement fait redessiner
 * la scène.
 */
export class Node {
	parent = null;
	depth = 0;
	name = '';
	face = null;
	children = null;
	isRemoved = false;
	isVisible = true;
	blendMode = 'normal';
	filters = [];
	/** Nœud qui limite ce qu'on voit de celui-ci, et nœud que celui-ci limite. */
	mask = null;
	masked = null;
	/** Profondeur du dernier voisin limité par ce nœud, null pour un nœud ordinaire. */
	maskUntil = null;
	/** Change chaque fois que l'aspect du nœud change. */
	version = 0;
	frameOfParent = 0;
	/** Les images ne déplacent plus ce qu'un programme a déplacé. */
	isMovedByProgram = false;
	#matrix = IDENTITY;
	#colors = SAME_COLORS;
	#turn = null;

	constructor(stage) {
		this.stage = stage;
	}

	get matrix() {
		return this.#matrix;
	}

	set matrix(matrix) {
		const isSame = isSameList(matrix, this.#matrix);
		this.#matrix = matrix;
		this.#turn = null;
		if (!isSame) {
			this.#move();
		}
	}

	get colors() {
		return this.#colors;
	}

	set colors(colors) {
		if (!isSameList(colors, this.#colors)) {
			const wasSeen = this.#isSeen;
			this.#colors = isSameList(colors, SAME_COLORS) ? SAME_COLORS : colors;
			if (wasSeen || this.#isSeen) {
				this.parent?.touch();
			}
		}
	}

	/** À appeler quand l'intérieur change. Ce qui se passe dans un nœud caché ne compte pas pour les autres. */
	touch() {
		for (let node = this; node !== null; node = node.parent) {
			node.version++;
			if (!node.#isSeen && !node.#isUseful) {
				return;
			}
		}
	}

	#move() {
		if (this.#isSeen || this.#isUseful) {
			this.parent?.touch();
		}
	}

	get #isSeen() {
		if (!this.isVisible) {
			return false;
		}
		if (!isClear(this.#colors)) {
			return true;
		}
		for (let node = this.parent; node !== null; node = node.parent) {
			if (canReveal(node.#colors)) {
				return true;
			}
		}
		return false;
	}

	/** Un nœud caché peut encore limiter ce qu'on voit des autres, ou en contenir un qui le fait. */
	get #isUseful() {
		return this.maskUntil !== null || [...this.stage.masks].some(mask => mask.isIn(this));
	}

	/** Vrai si `other` est ce nœud, ou l'un de ceux qui le contiennent. */
	isIn(other) {
		for (let node = this; node !== null; node = node.parent) {
			if (node === other) {
				return true;
			}
		}
		return false;
	}

	get world() {
		let matrix = this.#matrix;
		for (let node = this.parent; node !== null; node = node.parent) {
			matrix = combine(node.matrix, matrix);
		}
		return matrix;
	}

	toInside(x, y) {
		const back = invert(this.world);
		return back === null ? [NaN, NaN] : toPoint(back, x, y);
	}

	get bounds() {
		return null;
	}

	get look() {
		return this;
	}

	covers(x, y) {
		return !this.isHidden && this.containsPoint(x, y);
	}

	get isHidden() {
		return !this.isVisible || this.masked !== null;
	}

	containsPoint() {
		return false;
	}

	paint() {}

	setPosition(x, y) {
		const [a, b, c, d, oldX, oldY] = this.#matrix;
		this.isMovedByProgram = true;
		if (x !== oldX || y !== oldY) {
			this.#matrix = [a, b, c, d, x, y];
			this.#move();
		}
	}

	/** Taille et angles des axes, gardés car une taille nulle perdrait l'angle. */
	get turn() {
		if (this.#turn === null) {
			const [a, b, c, d] = this.#matrix;
			const angle = Math.atan2(b, a);
			this.#turn = {
				scaleX: Math.hypot(a, b),
				scaleY: Math.hypot(c, d),
				rotation: angle,
				skew: Math.atan2(-c, d) - angle,
			};
		}
		return this.#turn;
	}

	setTurn(change) {
		const turn = { ...this.turn, ...change };
		const { scaleX, scaleY, rotation, skew } = turn;
		this.matrix = [
			scaleX * Math.cos(rotation),
			scaleX * Math.sin(rotation),
			-scaleY * Math.sin(rotation + skew),
			scaleY * Math.cos(rotation + skew),
			this.#matrix[4],
			this.#matrix[5],
		];
		this.#turn = turn;
		this.isMovedByProgram = true;
	}

	modify({ matrix, colors, ratio, filters, blendMode, maskUntil }) {
		if (!this.isMovedByProgram) {
			if (matrix !== undefined) {
				this.matrix = matrix;
			}
			if (colors !== undefined) {
				this.colors = colors;
			}
			if (filters !== undefined && !areSame(filters, this.filters)) {
				this.filters = filters;
			}
			this.blendMode = blendMode ?? this.blendMode;
		}
		if (maskUntil !== undefined) {
			this.maskUntil = maskUntil + FRAME_DEPTH;
		}
		if (ratio !== undefined) {
			this.setRatio(ratio);
		}
		if ([filters, blendMode, maskUntil, ratio].some(value => value !== undefined)) {
			this.parent?.touch();
		}
	}

	setRatio() {}

	/** Limite ce qu'on voit de ce nœud à la place de `mask`. */
	setMask(mask) {
		if (this.mask !== null) {
			this.mask.masked = null;
			this.stage.masks.delete(this.mask);
		}
		if (mask !== null) {
			mask.masked?.setMask(null);
			mask.masked = this;
			this.stage.masks.add(mask);
		}
		this.mask = mask;
		this.parent?.touch();
	}

	leave() {
		this.isRemoved = true;
		this.setMask(null);
		this.masked?.setMask(null);
		this.children?.forEach(child => child.leave());
	}
}

export class DrawingNode extends Node {
	constructor(stage, drawing) {
		super(stage);
		this.drawing = drawing;
	}

	get bounds() {
		return this.drawing.bounds;
	}

	get look() {
		return this.drawing;
	}

	containsPoint(x, y) {
		return this.drawing.contains(...this.toInside(x, y));
	}

	paint(context, matrix, colors) {
		this.drawing.draw(context, matrix, colors);
	}
}

export class MorphNode extends DrawingNode {
	#morph;

	constructor(stage, morph) {
		super(stage, morph.at(0));
		this.#morph = morph;
	}

	setRatio(ratio) {
		this.drawing = this.#morph.at(ratio);
	}
}

/** Nœud qui en contient d'autres, le plus profond d'abord. */
class Group extends Node {
	children = [];

	get bounds() {
		return this.children.reduce((bounds, child) => joinBounds(bounds, moveBounds(child.matrix, child.bounds)), null);
	}

	at(depth) {
		return this.children.find(child => child.depth === depth) ?? null;
	}

	/** Prend la place du nœud qui était à cette profondeur. */
	add(node, depth) {
		const previous = this.at(depth);
		if (previous !== null) {
			this.remove(previous);
		}
		node.parent = this;
		node.depth = depth;
		const i = this.children.findIndex(child => child.depth > depth);
		this.children.splice(i === -1 ? this.children.length : i, 0, node);
		this.touch();
	}

	remove(node) {
		this.children.splice(this.children.indexOf(node), 1);
		this.#forget(node);
		node.leave();
		this.touch();
	}

	/** Laisse les programmes trouver un enfant par son nom. */
	introduce(node) {
		if (this.face !== null && node.name !== '' && node.face !== null && !Object.hasOwn(this.face, node.name)) {
			this.face[node.name] = node.face;
		}
	}

	#forget(node) {
		if (this.face !== null && node.face !== null && this.face[node.name] === node.face) {
			delete this.face[node.name];
			const other = this.children.find(child => child.name === node.name);
			if (other !== undefined) {
				this.introduce(other);
			}
		}
	}

	swap(node, depth) {
		const other = this.at(depth);
		if (other !== null) {
			other.depth = node.depth;
		}
		node.depth = depth;
		node.isMovedByProgram = true;
		this.children.sort((a, b) => a.depth - b.depth);
		this.touch();
	}

	containsPoint(x, y) {
		if (this.mask !== null && !this.mask.containsPoint(x, y)) {
			return false;
		}
		let hiddenUntil = -Infinity;
		for (const child of this.children) {
			if (child.maskUntil !== null) {
				hiddenUntil = child.containsPoint(x, y) ? -Infinity : child.maskUntil;
			} else if (child.depth > hiddenUntil && child.covers(x, y)) {
				return true;
			}
		}
		return false;
	}
}

/** Animation : groupe dont les images ajoutent, déplacent et retirent le contenu. */
export class Clip extends Group {
	frame = 0;
	isPlaying = true;
	#isStarted = false;

	constructor(stage, library, frames = [{}]) {
		super(stage);
		this.library = library;
		this.frames = frames;
	}

	replaceWith(library, frames) {
		[...this.children].forEach(child => this.remove(child));
		Object.assign(this, { library, frames, frame: 0, isPlaying: true });
		this.#advance();
	}

	run() {
		if (this.#isStarted) {
			this.stage.queue(this, 'onEnterFrame');
		}
		this.#isStarted = true;
		if (this.isPlaying) {
			this.#advance();
		}
	}

	#advance() {
		if (this.frame < this.frames.length) {
			this.#enter(this.frame + 1, true);
		} else if (this.frames.length > 1) {
			this.#show(1);
		} else {
			this.isPlaying = false;
		}
	}

	#enter(frame, isShown) {
		this.frame = frame;
		for (const change of this.frames[frame - 1].changes ?? []) {
			if (change.run !== undefined) {
				this.stage.queue(this, this.stage.scriptsOf(this.library)[change.run]);
			} else if (isShown && change.remove !== undefined) {
				this.#removeAt(change.remove);
			} else if (isShown) {
				this.#place(change, frame);
			}
		}
	}

	#removeAt(depth) {
		const child = this.at(depth + FRAME_DEPTH);
		if (child !== null) {
			this.remove(child);
		}
	}

	#place(change, frame) {
		const depth = change.at + FRAME_DEPTH;
		const previous = this.at(depth);
		if (change.show === undefined) {
			previous?.modify(change);
			return;
		}
		const node = this.stage.create(this.library, change.show);
		if (node === null) {
			return;
		}
		if (change.isMove && previous !== null) {
			node.matrix = previous.matrix;
			node.colors = previous.colors;
		}
		node.frameOfParent = frame;
		this.add(node, depth);
		node.modify(change);
		this.stage.start(node, change.name);
	}

	/** @param {number|string} target numéro ou étiquette */
	go(target, isPlaying) {
		const name = String(target).toLowerCase();
		let frame = this.frames.findIndex(({ label }) => label?.toLowerCase() === name) + 1;
		if (typeof target === 'number' || (frame === 0 && /^\d+$/.test(name))) {
			frame = Math.trunc(Number(target));
		}
		if (!(frame > 0)) {
			return;
		}
		this.isPlaying = isPlaying;
		if (frame !== this.frame) {
			this.#show(frame);
		}
	}

	/**
	 * Montre une image qui n'est pas la suivante. Ce qui y était déjà et y est encore est gardé : sa propre animation
	 * continue.
	 */
	#show(target) {
		const frame = Math.min(target, this.frames.length);
		const isBack = frame <= this.frame;
		const places = new Map();
		for (let i = isBack ? 1 : this.frame + 1; i <= frame; i++) {
			for (const change of this.frames[i - 1].changes ?? []) {
				if (change.remove !== undefined) {
					places.delete(change.remove);
					if (!isBack) {
						this.#removeAt(change.remove);
					}
				} else if (change.at !== undefined) {
					const place = places.get(change.at);
					const isNew = change.show !== undefined;
					places.delete(change.at);
					places.set(change.at, {
						change: { ...(isNew && !change.isMove ? {} : place?.change), ...change },
						frame: isNew || place === undefined ? i : place.frame,
					});
				}
			}
		}
		if (isBack) {
			[...this.children]
				.filter(child => child.depth < 0 && (child.frameOfParent > frame || !places.has(child.depth - FRAME_DEPTH)))
				.forEach(child => this.remove(child));
		}
		const list = [...places.values()].sort((a, b) => a.frame - b.frame);
		const apply = ({ change, frame }) => {
			const child = this.at(change.at + FRAME_DEPTH);
			if (isBack && child !== null) {
				child.modify({ matrix: IDENTITY, colors: SAME_COLORS, ...change });
			} else {
				this.#place(change, frame);
			}
		};
		list.filter(place => place.frame < frame).forEach(apply);
		this.#enter(frame, false);
		list.filter(place => place.frame >= frame).forEach(apply);
		this.touch();
	}

	leave() {
		super.leave();
		this.stage.forget(this);
	}
}

/** Bouton du fichier d'origine, avec un aspect par état de la souris. */
export class ButtonNode extends Group {
	#parts;
	#library;
	#target;

	constructor(stage, library, { parts }) {
		super(stage);
		this.#library = library;
		this.#parts = parts;
		this.#target = new Group(stage);
		this.#target.parent = this;
		this.#fill(this.#target, 'hit');
		this.showState('up');
	}

	/** @param {"up"|"over"|"down"} state */
	showState(state) {
		this.#fill(this, state);
	}

	#fill(group, state) {
		const parts = this.#parts.filter(({ states }) => states.includes(state));
		group.children
			.filter(child => !parts.some(part => part.at === child.depth && part.show === child.symbol))
			.forEach(child => group.remove(child));
		parts.forEach(part => {
			let child = group.at(part.at);
			if (child === null) {
				child = this.stage.create(this.#library, part.show);
				child.symbol = part.show;
				group.add(child, part.at);
				child.modify(part);
				this.stage.start(child);
			} else {
				child.modify(part);
			}
		});
	}

	containsPoint(x, y) {
		return this.#target.containsPoint(x, y);
	}

	leave() {
		super.leave();
		this.#target.leave();
	}
}

export class ImageNode extends Node {
	constructor(stage, bitmap, isSmooth) {
		super(stage);
		this.bitmap = bitmap;
		this.isSmooth = isSmooth;
		bitmap.viewers.add(this);
	}

	get bounds() {
		return [0, this.bitmap.width * 20, 0, this.bitmap.height * 20];
	}

	containsPoint(x, y) {
		const [left, top] = this.toInside(x, y);
		return left >= 0 && top >= 0 && left < this.bitmap.width * 20 && top < this.bitmap.height * 20;
	}

	paint(context, matrix, colors) {
		if (this.bitmap.picture === null) {
			return;
		}
		context.save();
		context.scale(20, 20);
		context.imageSmoothingEnabled = this.isSmooth;
		context.globalAlpha *= Math.max(0, Math.min(1, colors[3]));
		context.drawImage(this.bitmap.picture.tinted(colors), 0, 0);
		context.restore();
	}

	leave() {
		super.leave();
		this.bitmap.viewers.delete(this);
	}
}

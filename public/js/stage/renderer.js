import { SAME_COLORS, combine, combineColors, isSameList, joinBounds, moveBounds, scaleOf } from './geometry.js';
import { tint } from './drawings.js';
import { applyFilter, findStep, isLocal, marginOf } from './filters.js';
import { findChanges, readLook } from './looks.js';
import { forDrawing, forReading } from './spares.js';

const OPERATIONS = {
	layer: 'source-over',
	multiply: 'multiply',
	screen: 'screen',
	lighten: 'lighten',
	darken: 'darken',
	difference: 'difference',
	add: 'lighter',
	subtract: 'difference',
	invert: 'difference',
	alpha: 'destination-in',
	erase: 'destination-out',
	overlay: 'overlay',
	hardlight: 'hard-light',
};
/** Plus grand effet gardé avec ce qu'on n'en voit pas, en pixels. */
const MAX_AREA = 2_500_000;
/** Un effet qui change de forme de moins de pixels que cela est gardé. */
const UNSEEN = 0.25;
/** Un effet est refait en entier quand plus de cette part a changé. */
const MAX_PART = 0.5;
/** Couleurs d'un masque : seule sa forme compte. */
const SOLID = [0, 0, 0, 0, 0, 0, 0, 255];

export class Surface {
	/**
	 * @param {number[]} view
	 * @param {number} width le canvas peut être plus large que ce qui en sert
	 */
	constructor(canvas, view, width = canvas.width, height = canvas.height) {
		this.canvas = canvas;
		this.width = width;
		this.height = height;
		this.context = canvas.getContext('2d');
		this.view = view;
		this.scale = scaleOf(view) * 20;
	}

	draw(node) {
		this.#draw(node, node.parent === null ? this.view : combine(this.view, node.parent.world), SAME_COLORS);
	}

	/** Dessine une partie du contenu d'un groupe. */
	drawChildren(group, from, to) {
		this.#drawList(group.children.slice(from, to), combine(this.view, group.world), SAME_COLORS);
	}

	/** Dessine un nœud comme s'il était ailleurs, avec d'autres couleurs et sans ses effets. */
	drawInside(node, matrix, colors) {
		this.#drawContent(node, matrix, colors);
	}

	#draw(node, outer, outerColors) {
		if (node.isHidden) {
			return;
		}
		const colors = combineColors(outerColors, node.colors);
		if (colors[3] <= 0 && colors[7] <= 0) {
			return;
		}
		const matrix = combine(outer, node.matrix);
		if (node.filters.length > 0 || node.blendMode !== 'normal') {
			this.#drawBlended(node, matrix, colors) || this.#drawWithEffects(node, matrix, colors);
		} else {
			this.#drawContent(node, matrix, colors);
		}
	}

	/**
	 * Dessine directement ce qui n'a rien à aplatir, comme des étincelles : il peut y en avoir beaucoup.
	 *
	 * @return {boolean} false si c'était impossible
	 */
	#drawBlended(node, matrix, colors) {
		const spot = node.filters.length === 0 && node.blendMode !== 'alpha' ? findSpot(node, matrix, colors) : null;
		if (spot === null) {
			return false;
		}
		this.context.save();
		this.context.globalCompositeOperation = OPERATIONS[node.blendMode] ?? 'source-over';
		this.context.setTransform(...spot.matrix);
		spot.node.paint(this.context, spot.matrix, spot.colors);
		this.context.restore();
		return true;
	}

	#drawContent(node, matrix, colors) {
		if (node.mask !== null) {
			const reach = reachOf(node, matrix, this.scale);
			this.#drawThrough(node.mask, combine(this.view, node.mask.world), reach, (surface, dx, dy) => {
				surface.#drawInner(node, move(matrix, dx, dy), colors);
			});
		} else {
			this.#drawInner(node, matrix, colors);
		}
	}

	#drawInner(node, matrix, colors) {
		if (node.children !== null) {
			this.#drawList(node.children, matrix, colors);
			return;
		}
		this.context.setTransform(...matrix);
		node.paint(this.context, matrix, colors);
	}

	#drawList(nodes, matrix, colors) {
		for (let i = 0; i < nodes.length; i++) {
			const node = nodes[i];
			if (node.maskUntil === null) {
				this.#draw(node, matrix, colors);
				continue;
			}
			let end = i + 1;
			while (end < nodes.length && nodes[end].depth <= node.maskUntil) {
				end++;
			}
			const limited = nodes.slice(i + 1, end);
			i = end - 1;
			if (limited.length > 0) {
				const reach = reachOfAll(limited, matrix, this.scale);
				this.#drawThrough(node, combine(matrix, node.matrix), reach, (surface, dx, dy) => {
					surface.#drawList(limited, move(matrix, dx, dy), colors);
				});
			}
		}
	}

	/**
	 * @param {number[]|null} reach ce qui est dessiné, en pixels
	 * @param {(surface: Surface, dx: number, dy: number) => void} draw dessine sur une surface qui peut être décalée
	 */
	#drawThrough(mask, matrix, reach, draw) {
		const shapes = listShapes(mask, matrix);
		if (shapes.length === 0 || reach === null) {
			return;
		}
		const outline = shapes.length === 1 ? shapes[0].node.drawing?.outline : null;
		if (outline) {
			this.context.save();
			this.context.setTransform(...shapes[0].matrix);
			this.context.clip(outline, 'evenodd');
			draw(this, 0, 0);
			this.context.restore();
			return;
		}
		const region = this.#limit(moveBounds(matrix, mask.bounds), reach);
		if (region === null) {
			return;
		}
		const [x, y] = region;
		const content = this.#createPart(region);
		draw(content, -x, -y);
		const shape = this.#createPart(region);
		shape.#drawInner(mask, move(matrix, -x, -y), SOLID);
		content.context.setTransform(1, 0, 0, 1, 0, 0);
		content.context.globalCompositeOperation = 'destination-in';
		content.context.drawImage(shape.canvas, 0, 0);
		this.context.setTransform(1, 0, 0, 1, 0, 0);
		content.pasteOn(this.context, x, y);
		forDrawing.give(content.canvas);
		forDrawing.give(shape.canvas);
	}

	/** @param {number} step agrandissement */
	pasteOn(context, x, y, step = 1) {
		const { canvas, width, height } = this;
		context.drawImage(canvas, 0, 0, width, height, x, y, width * step, height * step);
	}

	/** @return {number[]|null} x, y, largeur et hauteur communes à toutes les limites, en pixels entiers */
	#limit(...list) {
		if (list.includes(null)) {
			return null;
		}
		const left = Math.max(0, ...list.map(bounds => Math.floor(bounds[0]) - 1));
		const right = Math.min(this.width, ...list.map(bounds => Math.ceil(bounds[1]) + 1));
		const top = Math.max(0, ...list.map(bounds => Math.floor(bounds[2]) - 1));
		const bottom = Math.min(this.height, ...list.map(bounds => Math.ceil(bounds[3]) + 1));
		return right > left && bottom > top ? [left, top, right - left, bottom - top] : null;
	}

	#createPart([x, y, width, height]) {
		return new Surface(forDrawing.take(width, height), move(this.view, -x, -y), width, height);
	}

	/** L'image d'un nœud avec ses filtres est gardée jusqu'à ce qu'il change. */
	#drawWithEffects(node, matrix, colors) {
		const turn = matrix.slice(0, 4);
		const [x, y] = [Math.round(matrix[4]), Math.round(matrix[5])];
		const known = node.effect ?? null;
		const isSame =
			known !== null &&
			known.filters === node.filters &&
			isNearly(known, turn) &&
			(hasSameLook(known, node) || this.#repair(known, node));
		const place = [x, y, this.width, this.height];
		const canStay = isSame && (known.isWhole || isSameList(known.place, place) || this.#slide(known, node, place));
		// Ce qui bouge sans autre changement n'aura pas à être refait.
		if (!canStay) {
			forget(known);
			node.effect = this.#createEffect(node, turn, place, isSame ? MAX_AREA : (this.width * this.height) / 4);
		}
		const { effect } = node;
		if (effect.surface === null) {
			return;
		}
		const { context } = this;
		context.save();
		context.setTransform(1, 0, 0, 1, 0, 0);
		context.globalAlpha = Math.max(0, Math.min(1, colors[3]));
		context.globalCompositeOperation = OPERATIONS[node.blendMode] ?? 'source-over';
		withColors(effect, colors).pasteOn(context, x + effect.x * effect.step, y + effect.y * effect.step, effect.step);
		context.restore();
	}

	/** Ne refait que ce qui entoure les pixels changés d'une image, comme un trou dans un terrain. */
	#repair(effect, node) {
		const look = readLook(node);
		const changes = this.#canPatch(effect, node) ? findChanges(effect.look, look) : null;
		if (changes === null || !changes.every(({ image }) => image.isIn(node))) {
			return false;
		}
		const origin = [...effect.turn, 0, 0];
		const [mx, my] = marginsOf(node, this.scale);
		const { width, height } = effect.surface;
		let changed = null;
		for (const { image, box } of changes) {
			let [matrix, margins] = [image.matrix, [0, 0]];
			for (let one = image.parent; one !== node; one = one.parent) {
				matrix = combine(one.matrix, matrix);
				margins = marginsOf(one, this.scale).map((margin, i) => margin + margins[i]);
			}
			const bounds = moveBounds(combine(origin, matrix), box.map(length => length * 20));
			changed = joinBounds(changed, widen(bounds, [margins[0] + mx + 2, margins[1] + my + 2]));
		}
		const left = Math.max(0, Math.floor(changed[0]) - effect.x);
		const right = Math.min(width, Math.ceil(changed[1]) - effect.x);
		const top = Math.max(0, Math.floor(changed[2]) - effect.y);
		const bottom = Math.min(height, Math.ceil(changed[3]) - effect.y);
		if ((right - left) * (bottom - top) > width * height * MAX_PART) {
			return false;
		}
		if (right > left && bottom > top) {
			this.#patch(effect, node, [left, right, top, bottom]);
			forgetTint(effect);
		}
		Object.assign(effect, { look, version: node.version });
		return true;
	}

	/** Quand un très grand nœud bouge, seules les bandes qui entrent dans la vue sont faites. */
	#slide(effect, node, place) {
		const bounds = reachOf(node, [...effect.turn, 0, 0], this.scale);
		if (!this.#canPatch(effect, node) || bounds === null || !isSameList(effect.place.slice(2), place.slice(2))) {
			return false;
		}
		const margins = marginsOf(node, this.scale);
		const whole = boxAround(bounds, margins);
		if (areaOf(whole) <= MAX_AREA) {
			return false;
		}
		const [mx, my] = margins;
		const [left, right, top, bottom] = this.#limitToView(whole, place, margins);
		const [width, height] = [right - left, bottom - top];
		// Les pixels du bord de l'ancienne vue n'ont pas tous leurs voisins.
		const { surface: old, x, y } = effect;
		const [fromX, toX] = [Math.max(left, x + mx) - left, Math.min(right, x + old.width - mx) - left];
		const [fromY, toY] = [Math.max(top, y + my) - top, Math.min(bottom, y + old.height - my) - top];
		if (toX <= fromX || toY <= fromY || (toX - fromX) * (toY - fromY) < width * height * MAX_PART) {
			return false;
		}
		const surface = new Surface(effect.spares.take(width, height), old.view, width, height);
		const kept = [toX - fromX, toY - fromY];
		surface.context.setTransform(1, 0, 0, 1, 0, 0);
		surface.context.drawImage(old.canvas, fromX + left - x, fromY + top - y, ...kept, fromX, fromY, ...kept);
		forget(effect);
		Object.assign(effect, { surface, place, x: left, y: top });
		for (const box of [
			[0, width, 0, fromY],
			[0, width, toY, height],
			[0, fromX, fromY, toY],
			[toX, width, fromY, toY],
		]) {
			if (box[1] > box[0] && box[3] > box[2]) {
				this.#patch(effect, node, box);
			}
		}
		return true;
	}

	#canPatch(effect, { filters }) {
		const isWritten = effect.surface !== null && effect.step === 1 && filters.length > 0;
		return isWritten && filters.every(filter => isLocal(filter, this.scale));
	}

	/** Refait une partie d'un effet, avec ses voisins, dont elle dépend. */
	#patch(effect, node, [left, right, top, bottom]) {
		const { x, y, surface, spares } = effect;
		const [mx, my] = marginsOf(node, this.scale);
		const box = [x + left - mx, x + right + mx, y + top - my, y + bottom + my];
		const { canvas, image } = this.#drawEffect(node, effect.turn, box, spares);
		surface.context.putImageData(image, left - mx, top - my, mx, my, right - left, bottom - top);
		spares.give(canvas);
	}

	/** Seulement ce qui se voit d'un grand nœud. */
	#limitToView([left, right, top, bottom], [x, y], [mx, my]) {
		return [
			Math.max(left, -x - mx),
			Math.min(right, this.width - x + mx),
			Math.max(top, -y - my),
			Math.min(bottom, this.height - y + my),
		];
	}

	/** @param {number} maxArea au-delà, seule la partie visible de l'effet est faite */
	#createEffect(node, turn, place, maxArea) {
		const origin = [...turn, 0, 0];
		const margins = marginsOf(node, this.scale);
		const spares = node.filters.length > 0 ? forReading : forDrawing;
		const effect = {
			version: node.version,
			look: readLook(node),
			filters: node.filters,
			turn,
			place,
			spares,
			bounds: node.bounds,
			step: findStep(node.filters, this.scale),
			surface: null,
			tinted: null,
			isWhole: true,
		};
		const bounds = reachOf(node, origin, this.scale);
		if (bounds === null) {
			return effect;
		}
		let box = boxAround(bounds, margins);
		if (areaOf(box) > maxArea) {
			const seen = this.#limitToView(box, place, margins);
			effect.isWhole = isSameList(seen, box);
			box = seen;
		}
		const { step } = effect;
		const [left, right, top, bottom] = box.map((side, i) => (i % 2 === 0 ? Math.floor(side / step) : Math.ceil(side / step)));
		if (right <= left || bottom <= top) {
			return effect;
		}
		const { surface } = this.#drawEffect(node, turn, [left, right, top, bottom], spares, step);
		return Object.assign(effect, { surface, x: left, y: top });
	}

	/**
	 * @param {number[]} box gauche, droite, haut et bas, à partir de la place du nœud
	 * @param {number} step pixels de la vue par pixel de l'effet
	 */
	#drawEffect(node, turn, [left, right, top, bottom], spares, step = 1) {
		const [width, height] = [right - left, bottom - top];
		const canvas = spares.take(width, height);
		// Les masques se trouvent à partir de la place du nœud sur la scène.
		const view = this.view.map(value => value / step);
		const world = combine(view, node.world);
		const surface = new Surface(canvas, move(view, -world[4] - left, -world[5] - top), width, height);
		surface.#drawContent(node, [...turn.map(value => value / step), -left, -top], SAME_COLORS);
		let image = null;
		if (node.filters.length > 0) {
			image = surface.context.getImageData(0, 0, width, height);
			node.filters.forEach(filter => applyFilter(image, filter, this.scale / step));
			surface.context.putImageData(image, 0, 0);
		}
		return { surface, canvas, image };
	}
}

function move([a, b, c, d, x, y], dx, dy) {
	return [a, b, c, d, x + dx, y + dy];
}

/** Certains décors changent de taille sans cesse, de bien moins d'un pixel. */
function isNearly({ turn, bounds }, next) {
	if (isSameList(turn, next)) {
		return true;
	}
	const change = moveBounds([...turn.map((value, i) => next[i] - value), 0, 0], bounds);
	return change !== null && change.every(length => Math.abs(length) < UNSEEN);
}

function hasSameLook(effect, node) {
	if (effect.version !== node.version) {
		if (!isSameList(effect.look, readLook(node))) {
			return false;
		}
		effect.version = node.version;
	}
	return true;
}

/** Seul dessin d'un nœud, s'il n'a qu'une couleur ou une image : `{ node, matrix, colors }`, ou null. */
function findSpot(node, matrix, colors) {
	if (node.mask !== null || node.maskUntil !== null) {
		return null;
	}
	if (node.children === null) {
		return node.drawing?.isSimple ? { node, matrix, colors } : null;
	}
	const shown = node.children.filter(child => !child.isHidden);
	const [child] = shown;
	return shown.length === 1 && child.filters.length === 0 && child.blendMode === 'normal'
		? findSpot(child, combine(matrix, child.matrix), combineColors(colors, child.colors))
		: null;
}

/** Feuilles d'un nœud, avec leur place. */
function listShapes(node, matrix) {
	return node.children === null
		? [{ node, matrix }]
		: node.children.filter(child => child.isVisible).flatMap(child => listShapes(child, combine(matrix, child.matrix)));
}

function marginsOf({ filters }, scale) {
	return filters.map(filter => marginOf(filter, scale)).reduce(([x, y], [mx, my]) => [x + mx, y + my], [0, 0]);
}

/** Ce que couvre un nœud avec les effets de son contenu, en pixels. */
export function reachOf(node, matrix, scale) {
	return node.children === null ? moveBounds(matrix, node.bounds) : reachOfAll(node.children, matrix, scale);
}

function reachOfAll(nodes, matrix, scale) {
	return nodes
		.filter(node => !node.isHidden)
		.reduce(
			(bounds, node) =>
				joinBounds(bounds, widen(reachOf(node, combine(matrix, node.matrix), scale), marginsOf(node, scale))),
			null,
		);
}

function widen(bounds, [mx, my]) {
	return bounds === null ? null : [bounds[0] - mx, bounds[1] + mx, bounds[2] - my, bounds[3] + my];
}

/** En pixels entiers, avec la place des effets. */
function boxAround([left, right, top, bottom], [mx, my]) {
	return [Math.floor(left) - mx - 1, Math.ceil(right) + mx + 1, Math.floor(top) - my - 1, Math.ceil(bottom) + my + 1];
}

const areaOf = ([left, right, top, bottom]) => (right - left) * (bottom - top);

function forgetTint(effect) {
	if (effect.tinted !== null) {
		forReading.give(effect.tinted.surface.canvas);
		effect.tinted = null;
	}
}

function forget(effect) {
	if (effect !== null && effect.surface !== null) {
		effect.spares.give(effect.surface.canvas);
		forgetTint(effect);
	}
}

/** L'opacité n'est pas appliquée. Les dernières couleurs sont gardées avec l'effet. */
function withColors(effect, colors) {
	const { surface } = effect;
	const change = [...colors.slice(0, 3), 1, ...colors.slice(4)];
	if (isSameList(change, SAME_COLORS)) {
		return surface;
	}
	if (effect.tinted === null || !isSameList(effect.tinted.change, change)) {
		forgetTint(effect);
		const { width, height } = surface;
		const copy = new Surface(forReading.take(width, height), surface.view, width, height);
		surface.pasteOn(copy.context, 0, 0);
		tint(copy.context, 0, 0, width, height, change);
		effect.tinted = { change, surface: copy };
	}
	return effect.tinted.surface;
}

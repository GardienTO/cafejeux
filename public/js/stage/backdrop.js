import { SAME_COLORS, isSameList } from './geometry.js';
import { platform } from './platform.js';
import { Surface } from './renderer.js';

/** Un nœud qui n'a pas changé depuis ce nombre d'images fait partie du fond. */
const STILL = 8;

/**
 * Fond d'une scène : les nœuds les plus bas, tant qu'ils ne changent pas, sont dessinés une fois et gardés. Un décor
 * coûte souvent plus que ce qui bouge devant.
 */
export class Backdrop {
	#place = [];
	#group = null;
	/** Aspect de chaque nœud à la dernière image, et depuis combien d'images. */
	#states = [];
	#surface = null;
	/** Nombre de nœuds déjà dessinés sur le fond. */
	#count = 0;

	/** @param {Array} place tout ce qui, hors de la scène, change l'image */
	draw(surface, root, place) {
		if (!isPlain(root)) {
			surface.draw(root);
			return;
		}
		const group = findGroup(root);
		// Certains jeux font trembler toute la scène.
		const whole = [...place, ...group.world];
		if (group !== this.#group || !isSameList(whole, this.#place)) {
			this.#place = whole;
			this.#group = group;
			this.#states = [];
			this.#forget();
		}
		const still = this.#countStill(group);
		if (still > this.#count) {
			this.#surface ??= this.#create(surface);
			this.#surface.drawChildren(group, this.#count, still);
			this.#count = still;
		}
		if (this.#count > 0) {
			surface.context.setTransform(1, 0, 0, 1, 0, 0);
			surface.context.drawImage(this.#surface.canvas, 0, 0);
		}
		surface.drawChildren(group, this.#count);
	}

	#create({ width, height, view }) {
		return new Surface(platform.createCanvas(width, height), view);
	}

	#forget() {
		this.#surface = null;
		this.#count = 0;
	}

	#countStill({ children, stage }) {
		this.#states = children.map((node, i) => {
			const last = this.#states[i];
			const look = readState(node);
			return { look, images: last !== undefined && isSameList(last.look, look) ? last.images + 1 : 0 };
		});
		const moving = this.#states.findIndex(({ images }, i) => images < STILL || isTied(children[i], stage));
		const still = moving === -1 ? children.length : moving;
		if (still < this.#count) {
			this.#forget();
		}
		return still;
	}
}

/** Premier nœud qui en contient plusieurs, à travers ceux qui n'ajoutent rien. */
function findGroup(root) {
	let group = root;
	while (group.children?.length === 1 && isPlain(group.children[0])) {
		[group] = group.children;
	}
	return group;
}

function isPlain({ isHidden, mask, maskUntil, filters, blendMode, colors, children }) {
	const isSimple = !isHidden && mask === null && maskUntil === null && filters.length === 0 && blendMode === 'normal';
	return isSimple && colors === SAME_COLORS && children !== null;
}

const readState = node => [
	node,
	node.version,
	node.depth,
	node.isHidden,
	node.blendMode,
	node.filters,
	...node.matrix,
	...node.colors,
];

/** Son aspect dépend de nœuds qui sont ailleurs. */
function isTied(node, { masks }) {
	return node.maskUntil !== null || [...masks].some(mask => mask.isIn(node) !== mask.masked.isIn(node));
}

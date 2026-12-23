import { SAME_COLORS } from './geometry.js';

/**
 * Tout ce qui décide de l'aspect de l'intérieur d'un nœud : deux listes égales donnent la même image. La version d'un
 * nœud change plus souvent que son aspect : certains programmes cachent un clip et le remontrent, ou remplacent un
 * dessin par le même, avant que rien ne soit dessiné.
 */
export function readLook(node) {
	const look = [];
	readInside(node, look, false);
	return look;
}

/** Ce qui est autour peut encore remontrer ce que ces couleurs cachent : voir canReveal(). */
export function isClear(colors) {
	return colors[3] <= 0 && colors[7] <= 0;
}

/** Ces couleurs peuvent montrer à l'intérieur ce qui serait invisible sans elles. */
export function canReveal(colors) {
	return colors[3] < 0 || colors[7] > 0;
}

/** @param {boolean} isRevealed ce qui est invisible peut encore se voir, à cause de ce qui est autour */
function readInside(node, look, isRevealed) {
	const { mask, children } = node;
	if (mask !== null) {
		look.push(mask, ...mask.world, ...node.world);
		readInside(mask, look, true);
	}
	if (children === null) {
		look.push(node.look, node.version);
		return;
	}
	for (const child of children) {
		const { colors, maskUntil } = child;
		// Même caché, un nœud peut limiter ce qu'on voit des autres.
		if (maskUntil === null && (child.isHidden || (!isRevealed && isClear(colors)))) {
			continue;
		}
		look.push(child.depth, maskUntil, child.isHidden, child.blendMode, child.filters, ...child.matrix);
		if (colors === SAME_COLORS) {
			look.push(SAME_COLORS);
		} else {
			look.push(...colors);
		}
		readInside(child, look, isRevealed || maskUntil !== null || canReveal(colors));
	}
	// Deux groupes côte à côte ne sont pas la même chose que l'un dans l'autre.
	look.push(null);
}

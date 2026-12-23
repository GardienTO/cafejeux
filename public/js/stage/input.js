import { ButtonNode, Clip } from './nodes.js';
import { TextNode } from './texts.js';

const HANDLERS = ['onPress', 'onRelease', 'onReleaseOutside', 'onRollOver', 'onRollOut', 'onDragOver', 'onDragOut'];

class Broadcaster {
	face = {};
	#listeners = new Set();

	constructor(stage) {
		this.stage = stage;
		const define = (name, value) => Object.defineProperty(this.face, name, { value, writable: true });
		define('addListener', listener => {
			this.#listeners.add(listener);
			return true;
		});
		define('removeListener', listener => this.#listeners.delete(listener));
	}

	/** Les clips écoutent toujours. */
	tell(name) {
		this.stage.clips.forEach(clip => {
			if (typeof clip.face[name] === 'function') {
				this.stage.queue(clip, name);
			}
		});
		this.#listeners.forEach(listener => {
			if (typeof listener?.[name] === 'function') {
				this.stage.queue(null, () => listener[name]());
			}
		});
	}
}

export class Pointer extends Broadcaster {
	/** En vingtièmes de pixel. */
	x = 0;
	y = 0;
	isHidden = false;
	#isAway = true;
	#hovered = null;
	#pressed = null;

	constructor(stage) {
		super(stage);
		Object.defineProperties(this.face, {
			hide: { value: () => this.#setHidden(true) },
			show: { value: () => this.#setHidden(false) },
		});
	}

	#setHidden(isHidden) {
		this.isHidden = isHidden;
	}

	get cursor() {
		if (this.isHidden) {
			return 'none';
		}
		const node = this.#hovered;
		return node === null || node instanceof TextNode || node.face?.useHandCursor === false ? 'default' : 'pointer';
	}

	move(x, y) {
		[this.x, this.y] = [x, y];
		this.#isAway = false;
		this.tell('onMouseMove');
		this.update();
	}

	press() {
		this.tell('onMouseDown');
		this.update();
		this.#pressed = this.#hovered;
		this.#send(this.#pressed, 'onPress', 'down');
	}

	release() {
		this.tell('onMouseUp');
		const pressed = this.#pressed;
		this.#pressed = null;
		if (pressed !== null) {
			const isInside = this.#hovered === pressed;
			this.#send(pressed, isInside ? 'onRelease' : 'onReleaseOutside', isInside ? 'over' : 'up');
			this.#hovered = isInside ? pressed : null;
		}
		this.update();
	}

	/** Les programmes voient encore sa dernière place. */
	leave() {
		this.#isAway = true;
		this.update();
	}

	/** Ce qui est sous la souris change même quand seuls les clips bougent. */
	update() {
		const node = this.#isAway ? null : this.#pick(this.stage.root);
		const old = this.#hovered?.isRemoved ? null : this.#hovered;
		this.#pressed = this.#pressed?.isRemoved ? null : this.#pressed;
		if (this.#pressed !== null) {
			// Tant que le bouton est enfoncé, seul compte le clip où il l'a été.
			const [isInside, wasInside] = [node === this.#pressed, old === this.#pressed];
			if (isInside !== wasInside) {
				this.#send(this.#pressed, isInside ? 'onDragOver' : 'onDragOut', isInside ? 'down' : 'over');
			}
			this.#hovered = isInside ? node : null;
			return;
		}
		if (node !== old) {
			this.#send(old, 'onRollOut', 'up');
			this.#send(node, 'onRollOver', 'over');
		}
		this.#hovered = node;
	}

	#send(node, name, state) {
		if (node === null || node instanceof TextNode) {
			return;
		}
		if (node instanceof ButtonNode) {
			node.showState(state);
		}
		this.stage.queue(node, name);
	}

	/** Clip qui réagit à la souris à cette place : celui de devant, ou le premier autour de lui. */
	#pick(node) {
		if (node.isHidden || (node.mask !== null && !node.mask.containsPoint(this.x, this.y))) {
			return null;
		}
		if (node instanceof TextNode) {
			return node.field.isSelectable && node.containsPoint(this.x, this.y) ? node : null;
		}
		const isSensitive =
			node instanceof ButtonNode || (node instanceof Clip && HANDLERS.some(name => typeof node.face[name] === 'function'));
		if (isSensitive && node.face?.enabled !== false && node.containsPoint(this.x, this.y)) {
			return node;
		}
		if (!(node instanceof Clip)) {
			return null;
		}
		let found = null;
		for (const child of [...node.children].reverse()) {
			if (child.maskUntil !== null) {
				if (found !== null && found.depth <= child.maskUntil) {
					if (child.containsPoint(this.x, this.y)) {
						return found.node;
					}
					found = null;
				}
			} else if (found === null) {
				const picked = this.#pick(child);
				found = picked === null ? null : { node: picked, depth: child.depth };
			}
		}
		return found?.node ?? null;
	}
}

export class Keyboard extends Broadcaster {
	#down = new Set();
	#last = 0;

	constructor(stage) {
		super(stage);
		Object.defineProperties(this.face, {
			isDown: { value: code => this.#down.has(code) },
			getCode: { value: () => this.#last },
		});
	}

	press(code) {
		this.#down.add(code);
		this.#last = code;
		this.tell('onKeyDown');
	}

	release(code) {
		this.#down.delete(code);
		this.#last = code;
		this.tell('onKeyUp');
	}

	/** Corrige une touche qui a pu changer pendant que la scène n'écoutait pas. */
	hold(code, isDown) {
		if (isDown) {
			this.#down.add(code);
		} else {
			this.#down.delete(code);
		}
	}

	/** Les programmes sont prévenus : certains notent les touches enfoncées. */
	releaseAll() {
		[...this.#down].forEach(code => this.release(code));
	}
}

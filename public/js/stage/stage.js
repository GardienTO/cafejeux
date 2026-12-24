import { Backdrop } from './backdrop.js';
import { NODE } from './faces.js';
import { isSameList } from './geometry.js';
import { Keyboard, Pointer } from './input.js';
import { createLanguage } from './language.js';
import { readLook } from './looks.js';
import { ButtonNode, Clip } from './nodes.js';
import { Surface } from './renderer.js';
import { Font, TextNode } from './texts.js';
import { BITMAP, defineTypes } from './types.js';

/** Une page restée cachée ne rattrape pas tout le temps passé. */
const MAX_STEP = 250;
/** Comme Flash, qui proposait d'arrêter les programmes qui bloquaient la page. */
const MAX_RUN = 8000;

/**
 * Joue une animation convertie : ses images, ses programmes, et ce qui lui arrive. La scène ne connaît pas la page :
 * `advance()` fait passer le temps, et `render()` dessine sur un canvas.
 */
export class Stage {
	time = 0;
	/** Le plus récent en dernier. */
	clips = new Set();
	/** Nœuds qui limitent ce qu'on voit d'un autre : voir Node.setMask(). */
	masks = new Set();
	/** Ce que la page peut appeler : ExternalInterface.addCallback de Flash. */
	callbacks = new Map();
	defaultFont = new Font({ name: '_sans' });
	#actions = [];
	#urgentActions = [];
	#isRunning = false;
	#runningSince = null;
	#isStopped = false;
	#maxRun;
	#timers = new Map();
	#lastTimer = 0;
	#nextFrame = 0;
	#names = 0;
	#scripts = new Map();
	#drawn = null;
	#backdrop = new Backdrop();

	/**
	 * @param {object} options
	 * @param {number} [options.width] taille en pixels, si ce n'est pas celle du fichier
	 * @param {Record<string, string>} [options.variables] données au clip principal
	 * @param {object} [options.host] ce que la page fait pour le programme : `call`, `load`, `request`, `openUrl`,
	 *   `trace`… Sa méthode `stopped` est appelée si le programme ne finit jamais.
	 * @param {() => number} [options.random]
	 * @param {number} [options.maxRun] temps maximal d'un programme, en millisecondes
	 */
	constructor(library, { width, height, variables = {}, host = {}, random = Math.random, maxRun = MAX_RUN } = {}) {
		this.width = width ?? library.details.width;
		this.height = height ?? library.details.height;
		this.period = 1000 / library.details.rate;
		this.host = host;
		this.random = random;
		this.#maxRun = maxRun;
		this.language = createLanguage(this);
		this.language.classes = new Map();
		this.pointer = new Pointer(this);
		this.keyboard = new Keyboard(this);
		defineTypes(this);
		this.root = new Clip(this, library, library.frames);
		this.root.face = this.#createFace(this.root);
		Object.assign(this.root.face, variables);
	}

	begin() {
		this.clips.add(this.root);
		this.root.run();
		this.#flush();
	}

	advance(elapsed) {
		const end = this.time + Math.min(elapsed, MAX_STEP);
		for (;;) {
			const timer = [...this.#timers.values()].reduce((a, b) => (a !== null && a.time <= b.time ? a : b), null);
			const next = Math.min(this.#nextFrame, timer?.time ?? Infinity);
			if (next > end) {
				break;
			}
			this.time = Math.max(this.time, next);
			if (timer !== null && timer.time === next) {
				this.#ring(timer);
			} else {
				this.#nextFrame += this.period;
				this.#playFrame();
			}
		}
		this.time = end;
	}

	#playFrame() {
		[...this.clips].reverse().forEach(clip => {
			if (!clip.isRemoved) {
				clip.run();
			}
		});
		this.#flush();
		this.pointer.update();
		this.#flush();
	}

	/**
	 * La fonction peut être donnée seule, ou par un objet et le nom de sa méthode.
	 *
	 * @return {number} à donner à clearTimer()
	 */
	addTimer(isRepeated, target, ...values) {
		const run =
			typeof target === 'function'
				? target
				: (
						name =>
						(...given) =>
							this.language.call(target, name, ...given)
					)(values.shift());
		// Flash ne sonne jamais plus souvent.
		const delay = Math.max(10, Number(values.shift()) || 0);
		const id = ++this.#lastTimer;
		this.#timers.set(id, { id, run, values, delay, isRepeated, time: this.time + delay });
		return id;
	}

	clearTimer(id) {
		this.#timers.delete(id);
	}

	#ring(timer) {
		if (timer.isRepeated) {
			timer.time += timer.delay;
		} else {
			this.#timers.delete(timer.id);
		}
		this.interrupt(() => timer.run(...timer.values));
	}

	/**
	 * Ajoute une action à lancer une fois l'image prête.
	 *
	 * @param {Node|null} node sans effet s'il quitte la scène entre-temps
	 * @param {Function|string} action script d'une image, ou nom d'une méthode de la face
	 */
	queue(node, action, isUrgent = false) {
		(isUrgent ? this.#urgentActions : this.#actions).push({ node, action });
	}

	#flush() {
		if (this.#isRunning) {
			return;
		}
		this.#isRunning = true;
		try {
			while (this.#urgentActions.length + this.#actions.length > 0) {
				const { node, action } = this.#urgentActions.shift() ?? this.#actions.shift();
				if (node?.isRemoved) {
					continue;
				}
				this.#protect(() => (typeof action === 'function' ? action(node?.face) : this.language.call(node.face, action)));
			}
		} finally {
			this.#isRunning = false;
		}
		this.texts.forEach(text => text.followVariable());
	}

	checkTime() {
		if (this.#isStopped || (this.#runningSince !== null && performance.now() - this.#runningSince > this.#maxRun)) {
			this.#isStopped = true;
			throw new Error('Ce programme ne finit jamais');
		}
	}

	/** Une erreur n'arrête que l'action où elle arrive, sauf si le programme ne finit jamais. */
	#protect(run) {
		if (this.#isStopped) {
			return undefined;
		}
		const isFirst = this.#runningSince === null;
		this.#runningSince ??= performance.now();
		try {
			return run();
		} catch (error) {
			if (this.host.report === undefined) {
				console.error(error);
			} else {
				this.host.report(error);
			}
			return undefined;
		} finally {
			if (isFirst) {
				this.#runningSince = null;
				if (this.#isStopped) {
					this.host.stopped?.();
				}
			}
		}
	}

	/** Lance ce qui vient de l'extérieur des images, et tout ce qui s'ensuit. */
	interrupt(run) {
		const result = this.#protect(run);
		this.#flush();
		return result;
	}

	call(name, ...values) {
		return this.callbacks.get(name)?.(...values);
	}

	/** Choix proposés au clic droit : `{ caption, choose }` */
	get menu() {
		const { language, root } = this;
		return (language.get(root.face.menu, 'customItems') ?? [])
			.filter(({ visible, enabled }) => visible && enabled)
			.map(item => ({
				caption: item.caption,
				choose: () => this.interrupt(() => language.call(item, 'onSelect', root.face, item)),
			}));
	}

	scriptsOf(library) {
		if (!this.#scripts.has(library)) {
			this.#scripts.set(library, library.code(this.language));
		}
		return this.#scripts.get(library);
	}

	texts = new Set();

	create(library, id) {
		return library.create(this, id);
	}

	/** Fait connaître aux programmes un nœud qui vient d'être ajouté, et le lance. */
	start(node, name, { isByProgram = false, values } = {}) {
		if (node instanceof TextNode && node.field.variable !== undefined) {
			this.texts.add(node);
		}
		if (!(node instanceof Clip || node instanceof TextNode || node instanceof ButtonNode)) {
			return node;
		}
		node.name = name ?? `instance${++this.#names}`;
		const type = this.language.classes.get(node.symbolName);
		node.face = this.#createFace(node, type);
		node.parent.introduce(node);
		if (!(node instanceof Clip)) {
			return node;
		}
		this.clips.add(node);
		node.run();
		this.language.namesOf(values).forEach(key => {
			if (key !== null) {
				node.face[key] = values[key];
			}
		});
		if (typeof type === 'function' && isByProgram) {
			type.apply(node.face);
		} else if (typeof type === 'function') {
			this.queue(node, face => type.apply(face), true);
		}
		return node;
	}

	#createFace(node, type) {
		const { MovieClip, TextField, Button } = this.language.globals;
		const usual = node instanceof Clip ? MovieClip : node instanceof TextNode ? TextField : Button;
		const face = Object.create((typeof type === 'function' ? type : usual).prototype);
		Object.defineProperty(face, NODE, { value: node });
		return face;
	}

	forget(clip) {
		this.clips.delete(clip);
	}

	isClip(value) {
		return value?.[NODE] instanceof Clip;
	}

	pathOf(face) {
		if (!this.isClip(face)) {
			return null;
		}
		const names = [];
		for (let node = face[NODE]; node.parent !== null; node = node.parent) {
			names.unshift(node.name);
		}
		return ['_level0', ...names].join('.');
	}

	bitmapOf(value) {
		return value?.[BITMAP];
	}

	/** @param {(event: string, ...values: unknown[]) => void} tell */
	loadInto(node, url, tell) {
		Promise.resolve(this.host.load?.(url)).then(
			library =>
				this.interrupt(() => {
					if (node === undefined || node.isRemoved || library === undefined) {
						tell('onLoadError', 'URLNotFound', 404);
						return;
					}
					tell('onLoadStart');
					tell('onLoadProgress', 1, 1);
					node.replaceWith(library, library.frames);
					tell('onLoadComplete', 200);
					this.queue(null, () => tell('onLoadInit'));
				}),
			() => this.interrupt(() => tell('onLoadError', 'URLNotFound', 404)),
		);
	}

	/** @return {Promise<{status: number, text: string|null}>} */
	request(url, options) {
		return this.host.request?.(url, options) ?? Promise.resolve({ status: 0, text: null });
	}

	openStore(name) {
		const data = this.host.store?.read(name) ?? {};
		return {
			data,
			flush: () => {
				this.host.store?.write(name, data);
				return true;
			},
		};
	}

	/** @param {number[]} view place de la scène sur le canvas : échelle, gauche, haut */
	render(canvas, [scale, x, y] = [1, 0, 0]) {
		const { version } = this.root;
		const place = [canvas, canvas.width, canvas.height, scale, x, y];
		const last = this.#drawn !== null && isSameList(this.#drawn.place, place) ? this.#drawn : null;
		if (last?.version === version) {
			return false;
		}
		const look = readLook(this.root);
		this.#drawn = { place, version, look };
		if (last !== null && isSameList(last.look, look)) {
			return false;
		}
		const context = canvas.getContext('2d');
		context.setTransform(1, 0, 0, 1, 0, 0);
		context.clearRect(0, 0, canvas.width, canvas.height);
		this.#backdrop.draw(new Surface(canvas, [scale / 20, 0, 0, scale / 20, x, y]), this.root, place);
		return true;
	}
}

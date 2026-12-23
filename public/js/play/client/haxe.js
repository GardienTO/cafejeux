import { amount, hide } from '../../stage/language.js';
import { DepthManager } from './depths.js';
import { NAMES, publish } from './names.js';

/**
 * Images par seconde pour lesquelles les vitesses des jeux ont été écrites. Elles viennent en réalité un peu plus vite.
 */
const WANTED_RATE = 32;
/** Une image plus longue est un accident : les animations ne doivent pas sauter. */
const MAX_IMAGE_SECONDS = 0.5;
const SMOOTHING = 0.95;
/** Part du temps d'une image, pour les jeux : 1 au rythme voulu, 2 s'il est deux fois plus lent. */
const RATIO = '-V;B';

/** Nombres au hasard identiques chez les deux joueurs, qui partagent la graine. */
export class OldRandom {
	#values = [];
	#i = 0;

	constructor(seed) {
		let value = seed ?? 0;
		for (let i = 0; i < 55; i++) {
			value = ((Math.trunc(value * 1103515245) & 0x3fffffff) + 12345) & 0x3fffffff;
			this.#values.push(value);
		}
	}

	int() {
		this.#i = (this.#i + 1) % 55;
		const value = (this.#values[(this.#i + 24) % 55] + this.#i) & 0x3fffffff;
		this.#values[this.#i] = value;
		return value;
	}

	random(count) {
		return this.int() % count;
	}

	rand() {
		return this.int() / 0x40000000;
	}
}

publish(OldRandom, { int: '9n6', rand: '*s};', random: 'random' });

class Timer {
	#getTime;
	#last;

	constructor(getTime) {
		this.#getTime = getTime;
		this.#last = getTime();
		this[RATIO] = 1;
	}

	update() {
		const now = this.#getTime();
		const seconds = (now - this.#last) / 1000;
		this.#last = now;
		if (seconds < MAX_IMAGE_SECONDS) {
			this[RATIO] = this[RATIO] * SMOOTHING + (1 - SMOOTHING) * seconds * WANTED_RATE;
		}
	}

	getRate() {
		return WANTED_RATE / this[RATIO];
	}
}

publish(Timer, { getRate: '[L2' });

/** Ce que haXe, le compilateur des jeux, et les outils de Motion Twin ajoutaient à Flash. */
export function installHaxe({ language }) {
	const { globals, prototypes } = language;
	extendArrays(prototypes.array);
	hide(prototypes.string, 'charCodeAt', function charCodeAt(index) {
		const code = this.charCodeAt(index);
		return code <= 0 ? null : code;
	});
	Object.assign(globals.Math, {
		NaN,
		NEGATIVE_INFINITY: -Infinity,
		POSITIVE_INFINITY: Infinity,
		isFinite: globals.isFinite,
		isNaN: globals.isNaN,
	});
	const { LoadVars, MovieClipLoader, Stage, TextFormat } = globals;
	Object.assign(globals.flash, { LoadVars, MovieClipLoader, Stage, TextFormat });

	const timer = new Timer(language.getTime);
	Object.assign(globals, {
		[NAMES.std]: createStd(language),
		[NAMES.bind]: (name, object) => bind(language, name, object),
		// Les jeux écrivent ce qu'ils font dans un journal que les joueurs n'ont jamais vu.
		[NAMES.haxe]: { [NAMES.log]: { [NAMES.trace]: () => {} } },
		[NAMES.tools]: { [NAMES.depthManager]: DepthManager, [NAMES.oldRandom]: OldRandom, [NAMES.timer]: timer },
	});
	return timer;
}

function extendArrays(prototype) {
	hide(prototype, 'copy', prototype.slice);
	hide(prototype, 'insert', function insert(i, item) {
		this.splice(i, 0, item);
	});
	hide(prototype, 'remove', function remove(item) {
		// Les jeux retirent aussi des nombres devenus des textes.
		const i = this.findIndex(one => one == item);
		if (i >= 0) {
			this.splice(i, 1);
		}
		return i >= 0;
	});
	hide(prototype, 'iterator', function iterator() {
		let i = 0;
		return { '1ll a': () => i < this.length, '7Y-7': () => this[i++] };
	});
}

function createStd({ random, toText }) {
	return {
		'9n6': value => Math.trunc(amount(value)),
		'+_PpF': toText,
		',Iq1+(': text => {
			const number = parseInt(toText(text), 10);
			return Number.isNaN(number) ? null : number;
		},
		random,
	};
}

/** Méthode qui garde son objet. Les jeux comparent ces deux valeurs pour la reconnaître. */
function bind({ get }, name, object) {
	const method = get(object, name);
	if (method === undefined || method === null) {
		return null;
	}
	const bound = (...values) => bound.f.apply(bound.o, values);
	return Object.assign(bound, { f: method, o: object });
}

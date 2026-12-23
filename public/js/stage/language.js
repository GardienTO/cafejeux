/**
 * Ce qu'il faut aux programmes convertis parce que JavaScript n'est pas tout à fait leur langage : lire un membre de
 * rien ne donne rien au lieu d'une erreur, les noms d'un objet sont listés depuis le dernier, etc. Chaque scène a son
 * propre langage : un programme qui change Array ou String ne change rien pour la page.
 */
const { getPrototypeOf, hasOwn } = Object;
const HOST_HAS_OWN = Object.prototype.hasOwnProperty;

/** Clé de la fonction qui construit ce que donne `new`, pour les types que JavaScript a déjà. */
export const BUILD = Symbol('build');

export function hide(object, name, value) {
	Object.defineProperty(object, name, { value, writable: true, configurable: true, enumerable: false });
}

/** Dans un calcul, null n'est pas un nombre, alors qu'il vaudrait 0 en JavaScript. */
export function amount(value) {
	return value === null ? NaN : value;
}

/** Quinze chiffres au plus. */
function numberToText(value) {
	return String(Number.isInteger(value) ? value : Number(value.toPrecision(15)));
}

function hasOwnProperty(name) {
	return this !== undefined && this !== null && hasOwn(Object(this), name);
}

export function createLanguage(stage) {
	/** Membres des types que JavaScript a déjà : les programmes en ajoutent. */
	const prototypes = { array: {}, string: {}, number: {}, boolean: {} };
	/** En JavaScript, les fonctions ont déjà un nom et une longueur. */
	const hidden = new WeakMap();
	const interfaces = new WeakMap();
	const holders = new WeakMap();
	const globals = {};
	globals._global = globals;
	let turns = 0;

	function toText(value) {
		switch (typeof value) {
			case 'string':
				return value;
			case 'number':
				return numberToText(value);
			case 'function':
				return '[type Function]';
			case 'object': {
				if (value === null) {
					return 'null';
				}
				const path = stage.pathOf(value);
				const text = path ?? call(value, 'toString');
				return typeof text === 'string' ? text : '[type Object]';
			}
			default:
				return String(value);
		}
	}

	function add(left, right) {
		return typeof left === 'string' || typeof right === 'string'
			? toText(left) + toText(right)
			: amount(left) + amount(right);
	}

	function get(object, name) {
		if (object === undefined || object === null) {
			return undefined;
		}
		switch (typeof object) {
			case 'object':
				if (Array.isArray(object)) {
					return hasOwn(object, name) ? object[name] : prototypes.array[name];
				}
				break;
			case 'string':
				return name === 'length' ? object.length : prototypes.string[name];
			case 'number':
				return prototypes.number[name];
			case 'boolean':
				return prototypes.boolean[name];
			case 'function':
				if (name === 'name' || name === 'length') {
					return hidden.get(object)?.[name];
				}
				break;
		}
		const value = object[name];
		return value === HOST_HAS_OWN ? hasOwnProperty : value;
	}

	function set(object, name, value) {
		if (object === undefined || object === null) {
			return;
		}
		if (typeof object === 'function' && (name === 'name' || name === 'length')) {
			hidden.set(object, { ...hidden.get(object), [name]: value });
		} else if (typeof object === 'function' || typeof object === 'object') {
			object[name] = value;
		}
	}

	function call(object, name, ...values) {
		const method = get(object, name);
		return typeof method === 'function' ? method.apply(object, values) : undefined;
	}

	function callValue(method, ...values) {
		return typeof method === 'function' ? method.apply(undefined, values) : undefined;
	}

	function create(type, ...values) {
		if (typeof type !== 'function') {
			return undefined;
		}
		if (type[BUILD] !== undefined) {
			return type[BUILD](...values);
		}
		const object = Object.create(type.prototype ?? Object.prototype);
		type.apply(object, values);
		return object;
	}

	function extend(child, parent) {
		if (typeof child !== 'function' || typeof parent !== 'function') {
			return;
		}
		child.prototype = Object.create(parent.prototype);
		hide(child.prototype, '__constructor__', parent);
	}

	/** Appelle le constructeur que celui de `owner` remplace. */
	function callSuper(owner, self, ...values) {
		const parent = owner.prototype.__constructor__;
		return typeof parent === 'function' ? parent.apply(self, values) : undefined;
	}

	/** Appelle la méthode que `owner` remplace : celle du type au-dessus de celui qui la porte. */
	function callSuperMethod(owner, self, name, ...values) {
		if (!holders.has(owner)) {
			for (let object = self; object !== null && object !== undefined; object = getPrototypeOf(object)) {
				if (Object.values(Object.getOwnPropertyDescriptors(object)).some(({ value }) => value === owner)) {
					holders.set(owner, getPrototypeOf(object));
					break;
				}
			}
		}
		// Un constructeur peut aussi appeler les méthodes du type au-dessus.
		const above = holders.get(owner) ?? getPrototypeOf(owner.prototype);
		const method = above?.[name];
		return typeof method === 'function' ? method.apply(self, values) : undefined;
	}

	function implement(type, ...list) {
		interfaces.set(
			type.prototype,
			list.filter(one => typeof one === 'function'),
		);
	}

	function isInstance(value, type) {
		if (typeof type !== 'function' || value === null || !['object', 'function'].includes(typeof value)) {
			return false;
		}
		if (type === globals.Object) {
			return true;
		}
		if (Array.isArray(value) || typeof value === 'function') {
			return type === (Array.isArray(value) ? globals.Array : globals.Function);
		}
		const inherits = object =>
			object !== null &&
			(object === type.prototype ||
				inherits(getPrototypeOf(object)) ||
				(interfaces.get(object) ?? []).some(one => inherits(one.prototype)));
		return inherits(getPrototypeOf(value));
	}

	/** Noms pris depuis la fin de la liste, où null vient en dernier. */
	function namesOf(object) {
		const names = new Set();
		const levels = [];
		if (object !== null && ['object', 'function'].includes(typeof object)) {
			for (let level = object; level !== null; level = getPrototypeOf(level)) {
				levels.push(Object.keys(level));
			}
			if (Array.isArray(object)) {
				levels.push(Object.keys(prototypes.array));
			}
		}
		levels.reverse().forEach(level =>
			level.forEach(name => {
				names.delete(name);
				names.add(name);
			}),
		);
		return [null, ...names];
	}

	function remove(object, name) {
		if (object === null || !['object', 'function'].includes(typeof object)) {
			return false;
		}
		// Pas Reflect.deleteProperty() : js/legacy-client.js remplace le Reflect du navigateur.
		return Object.getOwnPropertyDescriptor(object, name)?.configurable === true && delete object[name];
	}

	function typeOf(value) {
		if (value === null) {
			return 'null';
		}
		return stage.isClip(value) ? 'movieclip' : typeof value;
	}

	/** Liste qui connaît aussi la fonction appelée. */
	function argumentsOf(values, callee) {
		const list = [...values];
		hide(list, 'callee', callee);
		return list;
	}

	/** Les erreurs du moteur lui-même ne doivent pas être cachées. */
	function caught(error) {
		if (error instanceof Error) {
			throw error;
		}
		return error;
	}

	const PROPERTIES = [
		'_x',
		'_y',
		'_xscale',
		'_yscale',
		'_currentframe',
		'_totalframes',
		'_alpha',
		'_visible',
		'_width',
		'_height',
		'_rotation',
	];
	const targetOf = (clip, target) => (target === '' || target === undefined ? clip : target);

	return {
		globals,
		prototypes,
		toText,
		add,
		amount,
		get,
		set,
		call,
		callValue,
		create,
		extend,
		callSuper,
		callSuperMethod,
		implement,
		isInstance,
		namesOf,
		remove,
		typeOf,
		argumentsOf,
		caught,
		/** Appelée à chaque tour de boucle : arrête un programme sans fin. L'heure n'est lue que de temps en temps. */
		turn() {
			if ((++turns & 0xffff) === 0) {
				stage.checkTime();
			}
		},
		read: (clip, name) => (name in clip ? clip[name] : globals[name]),
		write(clip, name, value) {
			clip[name] = value;
		},
		getProperty: (clip, target, index) => get(targetOf(clip, target), PROPERTIES[index]),
		setProperty: (clip, target, index, value) => set(targetOf(clip, target), PROPERTIES[index], value),
		removeSprite: (clip, target) => call(targetOf(clip, target), 'removeMovieClip'),
		random: count => (count > 0 ? Math.floor(stage.random() * Math.trunc(count)) : 0),
		getTime: () => Math.floor(stage.time),
		openUrl: (url, target) => stage.host.openUrl?.(url, target),
		trace: value => stage.host.trace?.(toText(value)),
	};
}

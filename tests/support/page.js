import { createCanvas } from '@napi-rs/canvas';

/** Le minimum d'une page web pour l'élément des animations. */
class FakeElement extends EventTarget {
	children = [];
	style = {};
	attributes = {};
	isConnected = false;

	setAttribute(name, value) {
		this.attributes[name] = value;
	}

	getAttribute(name) {
		return this.attributes[name] ?? null;
	}

	hasAttribute(name) {
		return name in this.attributes;
	}

	append(...children) {
		this.children.push(...children);
		children.forEach(child => (child.parent = this));
	}

	replaceChildren(...children) {
		this.children = [];
		this.append(...children);
	}

	remove() {
		this.parent.children = this.parent.children.filter(child => child !== this);
	}

	get firstElementChild() {
		return this.children[0];
	}

	contains() {
		return false;
	}

	focus() {
		page.focused = this;
	}
}

function makeCanvas() {
	const canvas = createCanvas(300, 150);
	const element = new FakeElement();
	return Object.assign(canvas, {
		style: {},
		addEventListener: (...values) => element.addEventListener(...values),
		dispatchEvent: event => element.dispatchEvent(event),
		focus: () => (page.focused = canvas),
		remove: () => element.remove.call(canvas),
		setPointerCapture: () => {},
		getBoundingClientRect: () => ({
			left: 100,
			top: 50,
			width: parseFloat(page.size.width),
			height: parseFloat(page.size.height),
		}),
	});
}

class FakeObserver {
	constructor(callback) {
		this.callback = callback;
		page.observers.add(this);
	}

	observe() {}

	disconnect() {
		page.observers.delete(this);
	}
}

class FakeSizeObserver extends FakeObserver {
	observe() {
		this.callback([{ contentRect: { width: parseFloat(page.size.width) } }]);
	}
}

export const page = {
	size: { width: '300px', height: '300px' },
	elements: {},
	focused: null,
	body: new FakeElement(),
	frames: [],
	observers: new Set(),
	time: 0,

	install() {
		Object.assign(globalThis, {
			window: globalThis,
			devicePixelRatio: 1,
			HTMLElement: FakeElement,
			IntersectionObserver: FakeObserver,
			ResizeObserver: FakeSizeObserver,
			document: {
				body: this.body,
				createElement: name => (name === 'canvas' ? makeCanvas() : new FakeElement()),
				getElementById: () => null,
			},
			customElements: { define: (name, type) => (this.elements[name] = type) },
			getComputedStyle: () => this.size,
			requestAnimationFrame: callback => this.frames.push(callback) && callback,
			cancelAnimationFrame: callback => (this.frames = this.frames.filter(frame => frame !== callback)),
		});
	},

	async wait(frames) {
		for (let frame = 0; frame < frames; frame++) {
			this.time += 1000 / 60;
			this.frames.splice(0).forEach(callback => callback(this.time));
			await new Promise(resolve => setImmediate(resolve));
		}
	},

	scroll(isIntersecting) {
		[...this.observers]
			.filter(observer => !(observer instanceof FakeSizeObserver))
			.forEach(({ callback }) => callback([{ isIntersecting }]));
	},

	add(name, attributes) {
		const element = new this.elements[name]();
		Object.entries(attributes).forEach(attribute => element.setAttribute(...attribute));
		element.isConnected = true;
		return { element, ready: element.connectedCallback() };
	},

	send(target, type, values) {
		target.dispatchEvent(Object.assign(new Event(type, { cancelable: true }), { button: 0, pointerId: 1 }, values));
	},
};

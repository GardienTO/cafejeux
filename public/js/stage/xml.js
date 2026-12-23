const NAMES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0' };

function decode(text) {
	return text.replace(/&(?:#x([\da-f]+)|#(\d+)|(\w+));/gi, (all, hexadecimal, decimal, name) => {
		if (name !== undefined) {
			return NAMES[name] ?? all;
		}
		return String.fromCodePoint(hexadecimal === undefined ? Number(decimal) : parseInt(hexadecimal, 16));
	});
}

function encode(text) {
	return String(text).replace(/[&<>"']/g, character => `&${Object.keys(NAMES).find(name => NAMES[name] === character)};`);
}

/** Commentaire, section CDATA, déclaration, fin d'élément, début d'élément, texte. */
const PARTS = new RegExp(
	[
		/<!--[\s\S]*?-->/,
		/<!\[CDATA\[([\s\S]*?)\]\]>/,
		/<[?!][^>]*>/,
		/<\/([^\s>]+)\s*>/,
		/<([^\s/>]+)((?:\s+[^\s=/>]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/?)>/,
		/([^<]+)/,
		/</,
	]
		.map(({ source }) => source)
		.join('|'),
	'g',
);

class XmlNode {
	nodeType;
	nodeName;
	nodeValue;
	attributes = {};
	childNodes = [];
	parentNode = null;

	constructor(type, value) {
		this.nodeType = type;
		this.nodeName = type === 1 ? value : null;
		this.nodeValue = type === 1 ? null : value;
	}

	get firstChild() {
		return this.childNodes[0] ?? null;
	}

	get nextSibling() {
		const { childNodes } = this.parentNode ?? { childNodes: [] };
		return childNodes[childNodes.indexOf(this) + 1] ?? null;
	}

	appendChild(node) {
		this.insertBefore(node, null);
	}

	insertBefore(node, next) {
		node.removeNode();
		const i = next === null ? -1 : this.childNodes.indexOf(next);
		this.childNodes.splice(i === -1 ? this.childNodes.length : i, 0, node);
		node.parentNode = this;
	}

	removeNode() {
		if (this.parentNode !== null) {
			this.parentNode.childNodes.splice(this.parentNode.childNodes.indexOf(this), 1);
			this.parentNode = null;
		}
	}

	toString() {
		const inside = this.childNodes.join('');
		if (this.nodeType !== 1) {
			return encode(this.nodeValue ?? '');
		}
		if (this.nodeName === null) {
			return inside;
		}
		const attributes = Object.entries(this.attributes)
			.map(([name, value]) => ` ${name}="${encode(value)}"`)
			.join('');
		return `<${this.nodeName}${attributes}${inside === '' ? ' />' : `>${inside}</${this.nodeName}>`}`;
	}
}

export class XmlDocument extends XmlNode {
	/** Zéro quand le texte a été compris. */
	status = 0;

	constructor(text) {
		super(1, null);
		if (text !== undefined) {
			this.parseXML(text);
		}
	}

	createElement(name) {
		return new XmlNode(1, name);
	}

	createTextNode(text) {
		return new XmlNode(3, text);
	}

	parseXML(text) {
		this.childNodes = [];
		this.status = 0;
		let parent = this;
		for (const [all, data, closed, opened, attributes, isEmpty, content] of String(text).matchAll(PARTS)) {
			if (data !== undefined || content !== undefined) {
				parent.appendChild(new XmlNode(3, data ?? decode(content)));
			} else if (closed !== undefined) {
				if (parent.nodeName !== closed) {
					this.status = -10;
					return;
				}
				parent = parent.parentNode;
			} else if (opened !== undefined) {
				const node = new XmlNode(1, opened);
				for (const [, name, double, single] of attributes.matchAll(/([^\s=]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) {
					node.attributes[name] = decode(double ?? single);
				}
				parent.appendChild(node);
				parent = isEmpty === '' ? node : parent;
			} else if (all === '<') {
				this.status = -6;
				return;
			}
		}
		this.status = parent === this ? 0 : -9;
	}
}

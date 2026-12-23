// Lit les réponses du site comme le client d'origine : en XML. Une seule erreur, et il ignore toute la réponse.
import assert from 'node:assert/strict';

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00A0', middot: '·' };
const XML = 'amp|lt|gt|quot|apos', HTML = `${XML}|nbsp|middot`;
const TOKEN = /<!\[CDATA\[([^]*?)\]\]>|<!--[^]*?-->|<(\/?)([\w:-]+)((?:\s+[\w:-]+="[^"<]*")*)\s*(\/?)>|([^<]+)/y;

function checkText(text, where, entities) {
	const bad = new RegExp(`&(?!(?:${entities}|#\\d+|#x[\\da-f]+);)|\\]\\]>`, 'i').exec(text);
	assert.equal(bad, null, `${where} : ${text.slice(bad?.index, (bad?.index ?? 0) + 60)}`);
}

/** Les parties CDATA sont du HTML, écrit lui aussi avec toutes ses balises fermées. */
export function assertWellFormed(text, where, entities = XML) {
	const open = [];
	let token;
	for (let start = 0; start < text.length; start += token[0].length) {
		TOKEN.lastIndex = start;
		token = TOKEN.exec(text);
		assert.ok(token, `${where} : ${text.slice(start, start + 100)}`);
		const [, html, end, name, attributes, alone, content] = token;
		if (html !== undefined) assertWellFormed(html, where, HTML);
		if (content) checkText(content, where, entities);
		if (!name) continue;
		const names = [...attributes.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, attribute, value]) => {
			checkText(value, where, entities);
			return attribute;
		});
		assert.equal(new Set(names).size, names.length, `${where} : attribut répété dans <${name}${attributes}>`);
		if (end) assert.equal(open.pop(), name, `${where} : </${name}> près de ${text.slice(Math.max(0, start - 80), start)}`);
		else if (!alone) open.push(name);
	}
	assert.deepEqual(open, [], `${where} : balises restées ouvertes`);
}

/** Texte sans les échappements du HTML ni ceux des scripts qu'il contient. */
export function decode(html) {
	return html
		.replace(/&(?:#(\d+)|#x([\da-f]+)|(\w+));/gi, (all, decimal, hexadecimal, name) => (
			name ? ENTITIES[name] ?? all : String.fromCodePoint(decimal ? Number(decimal) : Number.parseInt(hexadecimal, 16))
		))
		.replace(/\\u([\da-f]{4})/gi, (_, code) => String.fromCharCode(Number.parseInt(code, 16)));
}
/** Premier groupe trouvé, dans le texte décodé. */
export function extract(pattern, html) {
	const match = pattern.exec(decode(html));
	assert.ok(match, `${pattern} est introuvable`);
	return match[1];
}
/** Texte visible, sur une ligne. */
export const visible = html => decode(html.replace(/<!\[CDATA\[|\]\]>/g, '').replace(/<[^>]*>/g, '')).replace(/\s+/g, ' ');
export const includes = (text, part, message = `« ${part} » est attendu`) => assert.ok(text.includes(part), `${message} : ${text.slice(0, 300)}`);
export const excludes = (text, part, message = `« ${part} » est de trop`) => assert.ok(!text.includes(part), message);

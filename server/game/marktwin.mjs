// Messages du forum d'Eternaltwin, écrits en Marktwin et rendus en HTML.
import { keepInks } from '../core/text.mjs';

const ICONS = {
	'hordes-smile': ':)', 'hordes-sad': ':(', 'hordes-blink': ';)', 'hordes-wink': ';)', 'hordes-surprise': ':o', 'hordes-lol': ':D',
	'hordes-hmm': ':?', 'hordes-grr': ':x', 'hordes-hangry': ':mechant:', 'hordes-horreur': '8O', 'hordes-iloveu': ':love:',
};
const BLOCKS = new Set([
	'p', 'div', 'ul', 'ol', 'li', 'pre', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'section', 'details', 'summary', 'table', 'tr', 'blockquote',
]);
const VOID = new Set(['hr', 'img', 'input', 'wbr', 'source', 'col', 'area', 'meta', 'link']);
const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0' };

const escape = text => text
	.replace(/[\\`[]/g, '\\$&')
	.replace(/@\{/g, '\\@{')
	// « :mot: » serait une icône d'Eternaltwin, et un « _ » seul commencerait un italique.
	.replace(/:(?=[a-z0-9_-]+:)/g, '\\:')
	.replace(/(?<!_)_(?!_)/g, '\\_');

/** Codes de core/text.mjs => Marktwin, qui n'a pas d'encres. */
export function toMarktwin(content) {
	const kept = [];
	const keep = text => `\x01${kept.push(text) - 1}\x02`;
	return escape(keepInks(content.replace(/[\x01\x02]/g, ''), [])
		.replace(/\[lien(?:=(https?:\/\/[^\]\s]+))?\](.+?)\[\/lien\]/gis, (_, target, label) => (
			target === undefined ? keep(escape(label.trim())) : `${label} (${keep(escape(target))})`
		))
		.replace(/https?:\/\/[^\s<>"\x01]+/gi, address => keep(escape(address)))
		.replace(/\[cite\](.+?)\[\/cite\]/gs, (_, quote) => `${keep('[quote]')}${quote}${keep('[/quote]')}`))
		.replace(/===(.+?)===/g, '**$1**')
		.replace(/(?<![\w*])\*(?=\S)([^*\n]+?)(?<=\S)\*(?![\w*])/g, '**$1**')
		.replace(/(?<!:)\/\/(?=\S)(.+?)(?<=\S)\/\//g, '_$1_')
		.replace(/\x01(\d+)\x02/g, (_, i) => kept[i]);
}

function character(code) {
	const isValid = code > 0 && code < 0x110000 && !(code >= 0xd800 && code < 0xe000);
	return isValid ? String.fromCodePoint(code) : '';
}
const decode = text => text.replace(/&(?:#x([0-9a-f]{1,6})|#(\d{1,7})|([a-z]{2,8}));/gi, (all, hexadecimal, decimal, name) => (
	name ? ENTITIES[name.toLowerCase()] ?? all : character(hexadecimal ? parseInt(hexadecimal, 16) : Number(decimal))
));
const attribute = (attributes, name) => decode(new RegExp(`(?:^|\\s)${name}\\s*=\\s*"([^"]*)"`, 'i').exec(attributes)?.[1] ?? '');

const wrap = (before, after = before) => text => text.trim() ? `${before}${text.trim()}${after}` : text;
function link(address, text) {
	const label = text.trim();
	if (!/^https?:\/\/[^\s"<>\]]+$/i.test(address)) return label;
	return label === '' || label === address ? `[lien]${address}[/lien]` : `[lien=${address}]${label}[/lien]`;
}
function converter(tag, attributes, isQuoted) {
	const classes = attribute(attributes, 'class').split(/\s+/);
	if (classes.includes('mkt-icon')) {
		const icon = classes.find(name => name.startsWith('mkt-icon-'))?.slice('mkt-icon-'.length);
		return () => icon ? ICONS[icon] ?? `:${icon}:` : '';
	}
	if (classes.includes('mkt-quoteauthor')) return text => text.trim() ? `${text.trim()} a écrit :\n` : '';
	switch (tag) {
		case 'strong': case 'b': return wrap('*');
		case 'em': case 'i': return wrap('//');
		case 'u': case 'ins': return wrap('__');
		case 'a': return text => link(attribute(attributes, 'href'), text);
		case 'li': return text => `• ${text.trim()}`;
		case 'blockquote': return isQuoted ? text => text : wrap('[cite]', '[/cite]');
		default: return text => text;
	}
}

/** HTML d'Eternaltwin => codes de core/text.mjs. */
export function fromHtml(html) {
	const open = [{ tag: '', text: '' }];
	const write = text => { open.at(-1).text += text; };
	const breakLine = () => { if (open.at(-1).text !== '' && !open.at(-1).text.endsWith('\n')) write('\n'); };
	const close = () => {
		const { tag, text, convert } = open.pop();
		if (BLOCKS.has(tag)) breakLine();
		write(convert(text));
		if (BLOCKS.has(tag)) breakLine();
	};
	for (const [all, slash, name, attributes, text] of html.matchAll(/<!--[^]*?-->|<(\/?)([a-z][a-z0-9]*)((?:[^>"]|"[^"]*")*)>|([^<]+)|</gi)) {
		if (all.startsWith('<!--')) continue;
		if (name === undefined) {
			write(decode(open.some(({ tag }) => tag === 'pre') ? all : (text ?? all).replace(/\r?\n/g, '')));
			continue;
		}
		const tag = name.toLowerCase();
		if (tag === 'br') write('\n');
		else if (VOID.has(tag)) write(tag === 'img' && !slash ? attribute(attributes, 'alt') : '');
		else if (!slash) {
			const isQuoted = open.some(element => element.tag === 'blockquote');
			open.push({ tag, text: '', convert: converter(tag, attributes, isQuoted) });
		} else if (open.some(element => element.tag === tag)) {
			while (open.at(-1).tag !== tag) close();
			close();
		}
	}
	while (open.length > 1) close();
	return keepInks(open[0].text, []).replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}

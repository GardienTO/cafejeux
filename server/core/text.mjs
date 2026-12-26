// Textes des joueurs en HTML, avec les codes du site d'origine : *gras*, //italique//, __souligné__, ===titre===,
// [cite]citation[/cite], [lien]adresse[/lien], [lien=adresse]texte[/lien], #2#texte coloré##, et les smileys.

/** Code tapé par les joueurs => nom de l'image. */
export const SMILEYS = {
	':)': 'smile', ':(': 'sad', ':D': 'biggrin', ';)': 'wink', ':quoi:': 'question', ':o': 'surprised', '8O': 'eek', '8)': 'cool',
	':x': 'mad', ':P': 'razz', ':!:': 'exclaim', ':?': 'confused', ':timide:': 'redface', ':lol:': 'lol', ':pleure:': 'cry',
	':mechant:': 'evil', ':sadique:': 'twisted', ':innocent:': 'rolleyes', ':wink:': 'wink2', ':dontcare:': 'dontcare', ':huh:': 'huh',
	':noon:': 'nooo', ':youpi:': 'yeah', ':idee:': 'idea', ':charte:': 'chart', ':fleche:': 'arrow', ':croix:': 'cross', ':love:': 'love',
	':sucreblanc:': 'sucreblanc', ':sucre:': 'sucreroux', ':mail:': 'mail', ':match:': 'fight', ':table:': 'table', ':tasse:': 'tasse',
	':caps:': 'cap', ':chrono:': 'chrono', ':keepcool:': 'keepcool',
};
const MAX_WORD = 30;
const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };

export const escapeHtml = text => String(text).replace(/[&<>"']/g, character => ENTITIES[character]);
/** Pour un texte entre apostrophes, même dans un attribut HTML. */
export const escapeJs = text => String(text).replace(/[^a-zA-Z0-9,._]/g, character => `\\u${character.charCodeAt(0).toString(16).padStart(4, '0')}`);
export const lengthOf = text => [...text].length;
export const cutAt = (text, length) => [...text].slice(0, length).join('');

const codes = Object.keys(SMILEYS).sort((a, b) => b.length - a.length).map(code => code.replace(/[()?!]/g, '\\$&'));
// Ni « &quot; » ni « :xmas: », une icône d'Eternaltwin, ne contiennent de smiley.
const SMILEY = new RegExp(`&#?\\w+;|${codes.filter(code => /^:\w+:$/.test(code)).join('|')}|:[a-z][a-z0-9-]+:|${codes.join('|')}`, 'g');
const drawSmileys = html => html.replace(SMILEY, code => (
	SMILEYS[code] === undefined ? code : `<img src="img/smiley/icon_${SMILEYS[code]}.gif" alt="${code}"/>`
));

/** Les caractères de contrôle casseraient le XML des fragments, et format() en utilise deux. */
const clean = text => text.toWellFormed().replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, '');
/** Coupe les mots plus larges que la page. */
const cut = text => text.replace(new RegExp(`[^\\s\\x01\\x02]{${MAX_WORD}}(?=[^\\s\\x01\\x02])`, 'gu'), '$& ');
const draw = text => drawSmileys(escapeHtml(text));
const shorten = address => lengthOf(address) > MAX_WORD ? `${cutAt(address, MAX_WORD)}...` : address;

/** Message de forum, message privé ou description de table. */
export function format(text) {
	// Les adresses contiennent des caractères qui ont un autre sens dans un texte : elles sont remises à la fin.
	const links = [];
	const withoutLinks = clean(text).replace(/\[lien(?:=(https?:\/\/[^\]\s]+))?\](.+?)\[\/lien\]/gis, (all, target, content) => {
		const address = (target ?? content).trim();
		if (!/^https?:\/\/[^\s"<>]+$/i.test(address)) return all;
		const label = target === undefined ? escapeHtml(shorten(address)) : draw(cut(content));
		links.push(`<a href="${escapeHtml(address)}" target="_blank" rel="noopener nofollow">${label}</a>`);
		return `\x01${links.length - 1}\x02`;
	});
	return draw(cut(withoutLinks))
		.replace(/===(.+?)===(?:\r\n|\n|\r)?/gs, '<h3>$1</h3>')
		.replace(/\[cite\](.+?)\[\/cite\](?:\r\n|\n|\r)?/gs, '<cite>$1</cite>')
		.replace(/(?<![\w*])\*(?=\S)(.+?)(?<=\S)\*(?![\w*])/gs, '<strong>$1</strong>')
		.replace(/(?<!:)\/\/(?=\S)(.+?)(?<=\S)\/\//gs, '<em>$1</em>')
		.replace(/__(?=\S)(.+?)(?<=\S)__/gs, '<u>$1</u>')
		.replace(/#([0-8])#(.+?)##/gs, '<span class="color_$1">$2</span>')
		.replace(/\r\n|\n|\r/g, '<br/>')
		.replace(/\x01(\d+)\x02/g, (_, i) => links[i] ?? '');
}
/** Smileys seulement. */
export const formatChat = text => draw(cut(clean(text).replace(/\s+/g, ' ').trim()));
/** Retire les encres que le joueur n'a pas. */
export const keepInks = (text, inks) => text.replace(/#([0-8])#(.+?)##/gs, (all, ink, content) => (
	inks.includes(Number(ink)) ? all : content
));

/** JSON sans « < » tel quel : rien ne peut y trouver un élément en le lisant comme une page. */
export const escapeJson = json => json.replaceAll('<', '\\u003C').replaceAll('>', '\\u003E');

/** Les macros du client d'origine ne rendent pas les textes sûrs. */
export function escape(text) {
	return String(text).replace(/[&<>"']/g, character => `&#${character.charCodeAt(0)};`);
}

export function hour(time) {
	const date = new Date(time);
	return [date.getHours(), date.getMinutes()].map(n => String(n).padStart(2, '0')).join(':');
}

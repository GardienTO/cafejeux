// Demandes lues comme l'attend le client d'origine, et ses réponses : des pages ou des « fragments » (docs/ARCHITECTURE.md).
import { cutAt, escapeHtml, escapeJson } from './text.mjs';
import { render } from './view.mjs';

export class HttpError extends Error {
	constructor(status) {
		super(`Erreur ${status}`);
		this.status = status;
	}
}
/** La valeur, ou une erreur 404 quand elle n'existe pas. */
export function found(value) {
	if (value === null || value === undefined || value === false) throw new HttpError(404);
	return value;
}
export function allowed(condition) {
	if (!condition) throw new HttpError(403);
}

/** Champs d'une adresse ou d'un formulaire. */
export class Input {
	#values;
	/** Les adresses d'origine séparent leurs champs par « ; ». */
	static query(text) { return new Input((text ?? '').replaceAll(';', '&')); }
	constructor(text) { this.#values = new URLSearchParams(text); }

	has(name) { return this.#values.has(name); }
	/** Sans les espaces autour, et coupé s'il est trop long. */
	text(name, maxLength = 255) {
		const text = (this.#values.getAll(name).at(-1) ?? '').replace(/\r\n?/g, '\n').replaceAll('\0', '');
		return cutAt(text.trim(), maxLength).trim();
	}
	/** Faux pour un champ vide. */
	hasInteger(name) { return /^\d{1,9}$/.test(this.#values.getAll(name).at(-1) ?? ''); }
	/** 0 si ce n'est pas un nombre. */
	integer(name) { return this.hasInteger(name) ? Number(this.text(name)) : 0; }
	page(last) { return Math.max(1, Math.min(last, this.integer('page'))); }
	/** Nombres d'un groupe de champs, séparés par « | ». */
	integers(name) { return this.text(name, 10_000).split('|').filter(id => /^[1-9]\d{0,8}$/.test(id)).map(Number); }
}

/** Méthodes ajoutées aux réponses. */
export const answers = {
	page(template, context = {}) { return this.html(render(template, context)); },
	html(text) { return this.type('html').send(text); },
	/** Fait demander d'autres fragments au client. */
	load(...paths) { return this.html(paths.map(path => `<load>${escapeHtml(path)}</load>`).join('')); },
	/** Fait recharger toute la page. */
	reboot() { return this.html('<reboot/>'); },
	alert(text) { return this.page('alert', { text }); },
	errors(...errors) { return this.page('errors', { errors }); },
	/** `value` : valeur, ou texte déjà en JSON. Le client attend exactement ce type. */
	data(value) {
		this.setHeader('Content-Type', 'application/json');
		this.end(escapeJson(typeof value === 'string' ? value : JSON.stringify(value)));
	},
};

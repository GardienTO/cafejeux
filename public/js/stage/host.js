import { Library } from './library.js';

const FOLDER = new URL('../../animations', import.meta.url).href;
const REQUEST = /^javascript:js\.XmlHttp\.get\('([^'\\]*)'\)$/;
const FOCUS = /^javascript:document\.getElementById\('([^'\\]*)'\)\.(focus|blur)\(\)$/;

export function loadLibrary(name) {
	return Library.load(`${FOLDER}/${name}`);
}

/** Ce que le site fait pour les programmes des animations. */
export const host = {
	/** @param {string} url nom d'une animation, ou adresse du fichier d'origine */
	load: url => loadLibrary(/([^/]+?)(?:\.swf)?(?:\?.*)?$/.exec(url)[1]),

	call(path, ...values) {
		const names = path.split('.');
		const name = names.pop();
		const owner = names.reduce((object, key) => object?.[key], window);
		return typeof owner?.[name] === 'function' ? owner[name](...values) : null;
	},

	async request(url, { method, body, headers }) {
		try {
			const response = await fetch(method === 'GET' && body !== '' ? `${url}?${body}` : url, {
				method,
				headers: { ...headers, ...(method === 'POST' && { 'Content-Type': 'application/x-www-form-urlencoded' }) },
				body: method === 'POST' ? body : undefined,
			});
			return { status: response.status, text: response.ok ? await response.text() : null };
		} catch {
			return { status: 0, text: null };
		}
	},

	/**
	 * Les fichiers d'origine lancent des scripts par des adresses : seules celles dont ils ont vraiment besoin sont
	 * acceptées.
	 */
	openUrl(url) {
		// Comme les navigateurs avec les adresses de scripts.
		const script = decodeURIComponent(url);
		const request = REQUEST.exec(script);
		const focus = FOCUS.exec(script);
		if (request !== null) {
			// L'éditeur d'avatar enregistre ainsi.
			const { XmlHttp } = window.js;
			request[1].startsWith('user/avatar?') ? XmlHttp.act(request[1]) : XmlHttp.get(request[1]);
		} else if (focus !== null) {
			document.getElementById(focus[1])?.[focus[2]]();
		}
	},

	store: {
		read(name) {
			try {
				return JSON.parse(localStorage.getItem(`animation:${name}`)) ?? undefined;
			} catch {
				return undefined;
			}
		},
		write(name, data) {
			try {
				localStorage.setItem(`animation:${name}`, JSON.stringify(data));
			} catch {
				// Les données durent autant que la page.
			}
		},
	},
};

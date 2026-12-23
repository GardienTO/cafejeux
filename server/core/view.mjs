// Pages en Twig, dans templates/. Ils sont lus une seule fois en production.
import { randomBytes } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {
	createEscapeNode, createMarkup, createPrintNode, createSynchronousEnvironment, createSynchronousFilesystemLoader, createSynchronousFilter,
	createSynchronousFunction,
} from 'twing';
import { isAdministrator, isModerator } from '../game/staff.mjs';
import { closedGames, setting } from '../game/settings.mjs';
import { dayName, duration, elapsed, fullDate, hourOf, now, shortDate, toIso } from './clock.mjs';
import { SMILEYS, escapeHtml, escapeJs, format } from './text.mjs';
import { version } from './version.mjs';

const FUNCTIONS = {
	version: () => version,
	is_moderator: isModerator,
	is_administrator: isAdministrator,
	is_closed: game => closedGames().includes(game.id),
	setting,
	smileys: () => new Map(Object.entries(SMILEYS)),
	unique_id: () => randomBytes(5).toString('hex'),
	/** Heure du serveur, comme l'attend l'animation des salles. */
	server_time: () => toIso(now()).slice(0, 19).replace('T', ' '),
};
const FILTERS = {
	full_date: fullDate, short_date: shortDate, day: dayName, hour: hourOf, elapsed, duration,
	formatted: text => createMarkup(format(text)),
	nl2br: text => createMarkup(escapeHtml(text).replaceAll('\n', '<br />\n')),
	// Celui de Twing laisse passer ce qui est déjà échappé pour un autre langage.
	e: (text, language = 'html') => createMarkup(language === 'js' ? escapeJs(text) : escapeHtml(text)),
};
/** Déjà du HTML : ce que le modèle contient lui-même. Les macros et des filtres rendent un texte marqué comme tel. */
const SAFE = new Set(['constant', 'block_function', 'parent_function']);
const isSafe = ({ type, children }) => type === 'conditional' ? isSafe(children.expr2) && isSafe(children.expr3) : SAFE.has(type);
/** Échappe tout ce qu'affiche un modèle. Celui de Twing (autoEscapingStrategy) oublie les blocs et les macros. */
const escaper = {
	enterNode: node => node,
	leaveNode(node) {
		if (node.type !== 'print' || isSafe(node.children.expression)) return node;
		return createPrintNode(createEscapeNode(node.children.expression, 'html'), node.line, node.column);
	},
};

function openTemplates() {
	const loader = createSynchronousFilesystemLoader(fs);
	loader.addPath(path.join(import.meta.dirname, '../templates'));
	return loader;
}
export function createViews(loader) {
	const environment = createSynchronousEnvironment(loader);
	environment.registerEscapingStrategy(escapeHtml, 'html');
	environment.addNodeVisitor(escaper);
	for (const [name, call] of Object.entries(FUNCTIONS)) {
		environment.addFunction(createSynchronousFunction(name, (_, ...values) => call(...values), call.length ? [{ name: 'value' }] : []));
	}
	for (const [name, call] of Object.entries(FILTERS)) {
		environment.addFilter(createSynchronousFilter(name, (_, ...values) => call(...values), name === 'e' ? [{ name: 'language', defaultValue: 'html' }] : []));
	}
	return environment;
}

let environment = null;
export function render(template, context) {
	if (environment === null || version === null) environment = createViews(openTemplates());
	return environment.render(`${template}.html.twig`, context, { strict: true });
}

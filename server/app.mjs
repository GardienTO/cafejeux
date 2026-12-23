// Application Express : fichiers de public/, puis pages du site.
import path from 'node:path';
import compression from 'compression';
import express from 'express';
import { PUBLIC } from './config.mjs';
import { Input, answers } from './core/http.mjs';
import { openSession } from './core/session.mjs';
import { securityHeaders } from './guards.mjs';
import { createRouter } from './routes.mjs';

const MAX_BODY = '200kb';
const WEEK = 7 * 24 * 3600;
const ANIMATIONS = path.join(PUBLIC, 'animations') + path.sep;

/** Scripts et styles vérifiés à chaque visite, images gardées une semaine. Les parties d'une animation ne marchent qu'ensemble. */
function cacheHeaders(res, file) {
	const isKept = /\.(gif|jpg|png|ico|mp3)$/.test(file) && !file.startsWith(ANIMATIONS);
	res.set('Cache-Control', isKept ? `max-age=${WEEK}` : 'no-cache');
}
function readBody(req, res, next) {
	req.body = typeof req.body === 'string' ? req.body : '';
	req.form = new Input(req.body);
	res.set('Cache-Control', 'no-store');
	next();
}
function reportError(error, req, res, next) {
	if (res.headersSent) return next(error);
	const status = error.status >= 400 && error.status < 500 ? error.status : 500;
	if (status === 500) console.error(`${req.method} ${req.path} :`, error);
	res.status(status).type('text/plain').end();
}

export function createApp() {
	const app = express();
	app.disable('x-powered-by');
	// L'adresse du joueur vient du serveur web, jamais du navigateur.
	app.set('trust proxy', 'loopback, linklocal, uniquelocal');
	app.set('query parser', text => Input.query(text));
	Object.assign(app.response, answers);

	app.use(securityHeaders, compression());
	app.use(express.static(PUBLIC, { index: false, redirect: false, cacheControl: false, setHeaders: cacheHeaders }));
	app.use(express.text({ type: () => true, limit: MAX_BODY }), readBody, openSession, createRouter());
	app.use((req, res) => res.status(404).type('text/plain').end());
	app.use(reportError);
	return app;
}

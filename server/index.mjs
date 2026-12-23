// Serveur de CaféJeux : pages, parties et juge, dans un seul programme (npm start). Il écoute sur HOST:PORT.
import http from 'node:http';
import { createApp } from './app.mjs';
import { config, configure, loadEnvFile } from './config.mjs';
import { connect, disconnect, hasSchema } from './core/db.mjs';
import { stopJudge } from './game/judge.mjs';
import { loadSettings } from './game/settings.mjs';

const STOP_TIMEOUT = 8_000;

process.on('unhandledRejection', error => console.error('CaféJeux : erreur non traitée :', error));

function fail(...message) {
	console.error('CaféJeux :', ...message);
	process.exit(1);
}
try {
	loadEnvFile();
	configure();
} catch (error) {
	fail(error.message);
}
try {
	connect(config.databaseUrl);
	if (!await hasSchema()) fail("la base est vide : lancez d'abord « npm run db:sync ».");
	await loadSettings();
} catch (error) {
	fail('base de données inaccessible (DATABASE_URL) :', error.message);
}

const server = http.createServer(createApp());
// Plus long que chez le serveur web placé devant (nginx : 60 s).
server.keepAliveTimeout = 65_000;
server.headersTimeout = 66_000;
server.on('error', error => fail(`impossible d'écouter sur ${config.host}:${config.port} :`, error.message));
server.listen(config.port, config.host, () => console.log(`CaféJeux : ${config.siteUri} (port ${config.port})`));

let isStopping = false;
/** Les demandes en cours se terminent. */
async function stop() {
	if (isStopping) return;
	isStopping = true;
	setTimeout(() => server.closeAllConnections(), STOP_TIMEOUT).unref();
	await new Promise(resolve => { server.close(resolve); });
	await stopJudge();
	await disconnect();
	process.exit(0);
}
process.on('SIGTERM', stop);
process.on('SIGINT', stop);

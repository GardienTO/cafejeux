/**
 * Serveur Eternaltwin local, où les nouveaux comptes marchent tout de suite. Un compte se confirme par un lien reçu par
 * e-mail ; le serveur local n'en envoie pas, il les écrit : ce script les lit et confirme les adresses.
 */
import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { setTimeout as sleep } from 'node:timers/promises';

const CONFIRMATION_URL = 'http://localhost:50320/api/v1/auth/email-confirmation';
const ATTEMPTS = 10;

async function confirm(address, token) {
	// Le message est écrit avant que le compte soit enregistré.
	for (let i = 0; i < ATTEMPTS; i += 1) {
		await sleep(200);
		const response = await fetch(CONFIRMATION_URL, {
			method: 'POST',
			headers: { 'content-type': 'application/json' },
			body: JSON.stringify({ token }),
		}).catch(() => null);
		if (response?.ok) {
			console.log(`Compte confirmé sans e-mail : ${address}`);
			return;
		}
	}
	console.error(`Le compte de ${address} n'a pas pu être confirmé`);
}

const settings = readFileSync('eternaltwin.toml', 'utf8');
writeFileSync('eternaltwin.toml', settings.replaceAll('SITE_URL', process.env.SITE_URL ?? 'http://localhost:8080'));
const server = spawn('npx', ['eternaltwin', 'start'], { stdio: ['ignore', 'inherit', 'pipe'] });
process.on('SIGTERM', () => server.kill('SIGTERM'));
process.on('SIGINT', () => server.kill('SIGINT'));
server.on('exit', code => process.exit(code ?? 0));

let message = null;
createInterface({ input: server.stderr }).on('line', line => {
	console.error(line);
	if (line.startsWith('MemMailer: email sent')) {
		message = {};
	}
	if (message === null) {
		return;
	}
	message.kind ??= line.match(/^\s+Kind: (\w+)/)?.[1];
	message.to ??= line.match(/^\s+To: (\S+)/)?.[1];
	const token = line.match(/"token": "([^"]+)"/)?.[1];
	if (token) {
		if (message.kind === 'VerifyEmail') {
			void confirm(message.to, token);
		}
		message = null;
	}
});

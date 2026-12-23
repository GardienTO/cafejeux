// Copie server/ dans build/, à la même profondeur, et note la version des scripts, styles et modèles (npm run build).
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const SOURCE = path.join(ROOT, 'server'), BUILD = path.join(ROOT, 'build');

function* files(folder) {
	const entries = fs.readdirSync(folder, { withFileTypes: true }).sort((a, b) => a.name < b.name ? -1 : 1);
	for (const entry of entries) {
		const file = path.join(folder, entry.name);
		if (entry.isDirectory()) yield* files(file);
		else yield file;
	}
}
function fingerprint() {
	const hash = createHash('sha256');
	for (const folder of [path.join(ROOT, 'public'), path.join(SOURCE, 'templates')]) {
		for (const file of files(folder)) {
			if (/\.(js|css|twig)$/.test(file)) hash.update(path.relative(ROOT, file).replaceAll('\\', '/')).update(fs.readFileSync(file));
		}
	}
	return hash.digest('hex').slice(0, 12);
}

fs.rmSync(BUILD, { recursive: true, force: true });
fs.cpSync(SOURCE, BUILD, { recursive: true });
const version = fingerprint();
fs.writeFileSync(path.join(BUILD, 'version.txt'), version);
console.log(`CaféJeux : serveur copié dans build/ (version ${version}).`);

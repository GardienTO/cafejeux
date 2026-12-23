// Schéma de la base (npm run db:sync), à lancer à l'installation et à chaque mise à jour, avant le serveur, avec un compte qui a le
// droit de créer des tables. Il ajoute ce qui manque et ne supprime rien.
import { configure, loadEnvFile } from './config.mjs';
import { applySchema, connect, disconnect } from './core/db.mjs';

try {
	loadEnvFile();
	connect(configure().databaseUrl);
	await applySchema();
	console.log('CaféJeux : schéma de la base à jour.');
	await disconnect();
} catch (error) {
	console.error('CaféJeux : schéma impossible à appliquer (DATABASE_URL) :', error.message);
	process.exit(1);
}

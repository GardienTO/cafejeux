// Nomme l'état des scripts, styles et modèles : une page restée ouverte sait quand les siens sont anciens (js/live/refresh.js).
// Écrite par tools/build-server.mjs. Null en développement : les pages ne se rechargent alors jamais d'elles-mêmes.
import fs from 'node:fs';
import path from 'node:path';

const FILE = path.join(import.meta.dirname, '../version.txt');
export const version = fs.existsSync(FILE) ? fs.readFileSync(FILE, 'utf8') : null;

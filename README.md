# CaféJeux — portage sans Flash

Portage non officiel de **CaféJeux** (Motion Twin), le site de jeux à deux joueurs, sans Flash : les pages d'origine, et
les jeux d'origine convertis en JavaScript et dessinés sur un canvas. Un seul serveur Node.js (Express + PostgreSQL) sert
le site, transmet les coups des parties en ligne et les vérifie.

> **Projet de fan, non officiel.** Ce portage n'est ni fait, ni soutenu, ni approuvé par Motion Twin, qui reste
> titulaire de CaféJeux. Il s'appuie sur l'[archive du site](https://github.com/Toad06/CafeJeux-Archive) réunie par
> **Toad06**, et se connecte aux comptes d'[Eternaltwin](https://eternaltwin.org/).

## Lancer

Avec Docker :

```sh
docker compose up
```

puis ouvrir <http://localhost:8080/>. Un Eternaltwin de test démarre avec le site (<http://localhost:50320/>) : se
connecter avec `alice` / `aaaaaaaaaa`, qui est administratrice, ou `bob` / `bbbbbbbbbb`. Pour essayer un duel tout seul,
ouvrir les deux comptes dans deux navigateurs, ou une fenêtre privée.

Un compte créé sur cet Eternaltwin est confirmé tout seul après une seconde, et disparaît avec son conteneur. Si un port
est pris, copier `.env.example` en `.env` et changer `SITE_PORT` ou `ETERNALTWIN_PORT`. Après une modification de
`server/` : `docker compose restart app`. `docker compose down` arrête tout (les données restent), `docker compose down -v`
repart de zéro.

**Sans Docker** : Node.js 22.12+ et PostgreSQL 14+ ; `cp .env.example .env` (le remplir), puis `npm ci`, `npm run build`,
`npm run db:sync` et `npm start`.

**Mise en ligne** : voir [INSTALL.md](INSTALL.md).

**Développement** :

```sh
npm run dev   # serveur lancé depuis server/, relancé à chaque changement
npm test      # tests du serveur, des scripts du navigateur, des jeux et du juge, sans base ni Docker
```

## Organisation

| Dossier / fichier | Contenu |
|---|---|
| `public/` | **Le site côté navigateur**, servi tel quel : scripts, styles, images et sons |
| `public/js/legacy-client.js`, `public/css/legacy.css` | Le client et la feuille de style d'origine |
| `public/js/stage/` | Le moteur qui joue les animations et les jeux convertis |
| `public/js/live/`, `public/js/duel/` | Nouvelles en direct (chat, défis, annonces) et parties en ligne |
| `public/js/play/` | Ce qui entoure un jeu : son client, le lien entre deux joueurs, les robots |
| `public/animations/` | Les animations et les jeux d'origine, convertis de Flash |
| `server/` | **Le serveur** : démarrage (`index.mjs`), configuration (`config.mjs`), application Express (`app.mjs`), adresses (`routes.mjs`), droits (`guards.mjs`), schéma PostgreSQL (`schema.sql`, appliqué par `dbsync.mjs`) |
| `server/controllers/` | Un fichier par partie du site : duels, tables, forums, boutique, administration (`admin/`)… |
| `server/game/` | Règles du site : joueurs, sucres et caps, duels, défis, tables, réglages |
| `server/core/` | Base de données, sessions, demandes et réponses, modèles, textes des joueurs |
| `server/judge/` | Le juge, qui rejoue les parties et refuse les coups interdits |
| `server/templates/` | Pages et fragments (Twig) |
| `server/resources/` | Jeux, boissons et boutique (JSON) |
| `build/` | Le serveur construit (copie de `server/` par `npm run build`), lancé par `npm start` ; pas dans le dépôt |
| `tools/` | Construction du serveur |
| `tests/` | Tests du navigateur (`client/`) et du serveur (`server/`) |
| `docker/` | nginx et Eternaltwin de test, pour `compose.yaml` |
| `docs/` | [Fonctionnement du site](docs/ARCHITECTURE.md) et [messages des jeux](docs/PROTOCOLE.md) |

## Ce qui vient du site d'origine

- **Jeux** : les 10 jeux sortis (et 3 prototypes, à deux sur le même écran) tournent avec leur programme d'origine,
  converti en JavaScript. Les quelques changements faits à ces programmes sont listés dans
  [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md#animations-et-jeux).
- **Pages** : accueil, éditeur d'avatar, boisson du jour, bar, règles, classements, boutique, tables et leur salle,
  forums, messages privés, profils. Les pages qu'aucune archive ne garde ont été réécrites d'après la feuille de style
  et le client.
- **Règles du site** : sucres blancs et roux, caps, expérience, classements. Le serveur d'origine n'a jamais été
  publié : il a été réécrit en entier. Les valeurs absentes des archives sont des choix de ce portage :
  `server/game/settings.mjs` et `server/game/scores.mjs`.

## Ajouts du portage

- Parties en ligne vérifiées par un juge, qui connaît le vrai gagnant de tous les jeux sauf Anticorp's.
- Robots de trois niveaux quand aucun adversaire ne vient, parties à regarder en direct ou après coup, jeu agrandi ou en plein écran.
- Éditeur de salle : plusieurs meubles choisis avec un rectangle et déplacés ensemble.
- Administration complète : joueurs et sanctions, cadeaux, parties, tables, signalements, nouvelles, prix, réglages,
  journal.
- Rien ne s'achète avec de l'argent : les sucres roux sont offerts chaque jour, ou échangés contre des caps.

## Ce qui manque

- Un juge pour Anticorp's, dont le sol est une image que chaque navigateur dessine un peu différemment.
- Reprendre une partie après avoir rechargé la page.
- Les visiteurs dans la salle d'une table : seuls ses membres y entrent.

## Merci

- **Motion Twin**, pour CaféJeux et pour le [code source de ses jeux](https://github.com/motion-twin/WebGamesArchives).
- **Toad06**, pour l'[archive de CaféJeux](https://github.com/Toad06/CafeJeux-Archive) : sans elle, ce portage
  n'existerait pas.
- **Eternaltwin**, pour les comptes et les outils.

## Licence

CaféJeux © Motion Twin. Le code écrit pour ce portage est sous [AGPL-3.0-or-later](LICENSE). Le reste ne l'est pas :

- **Jeux de Motion Twin** (`public/animations/`, `public/js/home-animation/art.js`) : leur code source est publié dans
  [WebGamesArchives](https://github.com/motion-twin/WebGamesArchives) sous
  [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr) : usage non commercial, attribution,
  partage dans les mêmes conditions.
- **Site de Motion Twin** (images, sons, `legacy.css`, `legacy-client.js`, `public/ctpl/`, textes des pages et de
  `server/resources/`) : sa licence n'est pas connue.
- **Travail de Toad06** : l'archive d'où vient tout cela, les réparations d'Anticorp's, de Ferme-la, de Hordes et
  d'Utopiz, une partie des corrections de `site.css`, et le mode à deux joueurs dont s'inspire
  `public/js/play/bridge.js`.

# Mettre CaféJeux en ligne

Le site est un seul serveur **Node.js** (`server/`, Express) : il sert les pages et les fichiers, transmet les coups des
parties en ligne et les vérifie. Les données sont dans **PostgreSQL**, rien n'est gardé sur le disque.

Il faut **Node.js 22.12+**, **PostgreSQL 14+** et, devant, un serveur web pour HTTPS, de préférence en HTTP/2 avec les
navigateurs : les pages demandent des nouvelles toutes les quelques secondes. `compose.yaml` ne sert qu'au
développement.

## Sur Eternaltwin

Katal, l'outil de mise en ligne d'Eternaltwin, fait tout lui-même : `npm ci`, `npm run build`, `npm run db:sync` avec le
compte propriétaire de la base, puis `build/index.mjs` avec un compte qui ne peut que lire et écrire les données. Il
écrit aussi `.env` : port, adresse, base et connexion Eternaltwin.

Il reste à demander à un administrateur d'Eternaltwin :

- une application `cafejeux`, avec `https://<jeu>/oauth/callback` comme adresse de retour et la permission `base` ;
- un canal avec `ssr = true` et `node = "22.x"`, et dans son `environment` :

| Variable | Valeur |
|---|---|
| `HOST` | `::1`, où nginx cherche le serveur |
| `CAFEJEUX_ADMINISTRATORS` | facultatif : ids Eternaltwin des administrateurs, séparés par des virgules. Sans elle, le compte de l'auteur du portage ; `aucun` : personne. Ils nomment les modérateurs sur le site |

## Ailleurs

```sh
npm ci
npm run build            # server/ -> build/, et version des scripts et des modèles
cp .env.example .env     # puis le remplir
npm run db:sync          # tables de la base
npm prune --omit=dev     # facultatif
npm start
```

**Configuration** : variables d'environnement, ou fichier `.env` à la racine (l'environnement passe avant). Elles sont
vérifiées au démarrage. Liste complète : `.env.example`.

**Base** : `db:sync` ajoute ce qui manque et ne supprime rien. À lancer à chaque mise à jour, avant le serveur, avec un
compte qui peut créer des tables ; celui du serveur n'en a pas besoin.

**Serveur web** : il relaie tout au serveur Node, comme dans `docker/nginx.conf`. Le site doit être à la racine de son domaine.
`X-Forwarded-For` doit donner l'adresse du joueur, qui sert à repérer les doubles comptes.

## Mettre à jour

Reprendre les mêmes commandes, puis relancer le serveur : il finit les demandes en cours et s'arrête en moins d'une
seconde, sans interrompre les parties. Les pages ouvertes se rechargent d'elles-mêmes, dès que le joueur n'a rien en
cours.

## Sauvegarder

Tout est dans la base :

```sh
pg_dump -Fc "$DATABASE_URL" > cafejeux.dump
```

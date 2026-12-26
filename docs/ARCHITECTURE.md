# Fonctionnement du site

Le site est un seul serveur Node.js (Express, Twig, PostgreSQL). `server/index.mjs` le démarre, `server/routes.mjs` liste ses
adresses, et `server/guards.mjs` contient ce qui passe avant les pages. Le [juge](#juge), qui vérifie les coups des parties en
ligne, tourne dans un fil à part du même programme.

| Dossier de `server/` | Rôle |
|---|---|
| `controllers/` | une fonction par adresse : lit la demande, appelle `game/`, choisit une page |
| `game/` | règles du site et requêtes SQL : un fichier par sujet, sans rien savoir du navigateur |
| `core/` | outils communs : base, sessions, demandes et réponses, modèles, textes, heure |
| `templates/` | pages et fragments |
| `judge/` | règles des jeux |

- `core/db.mjs` nomme les valeurs des requêtes, comme `:id`. Dans `transaction()`, toutes les requêtes passent par la même
  connexion, où qu'elles soient écrites.
- Deux demandes peuvent toujours arriver ensemble. Un changement est donc une seule requête conditionnelle, dont le nombre
  de lignes dit si elle a réussi : personne ne dépense deux fois le même sucre.
- `schema.sql` est appliqué par `npm run db:sync` avant chaque version, avec un compte à part. Il ne contient que des
  `IF NOT EXISTS` : une nouvelle colonne s'ajoute à la fin, avec `ALTER TABLE … ADD COLUMN IF NOT EXISTS`.
- Aucune tâche de fond : les limites de temps sont vérifiées quand un joueur demande des nouvelles.
- Le moteur Twig n'échappe rien de lui-même : `core/view.mjs` ajoute l'échappement à chaque `{{ … }}`.
- Les tests ouvrent le vrai site sur une base PostgreSQL en mémoire (`tests/support/site.js`) et remplacent l'heure, le juge
  et Eternaltwin.

`npm run build` copie `server/` dans `build/` et y note la version des scripts, des styles et des modèles. Quand elle change,
`js/live/refresh.js` recharge la page ouverte dès que le joueur ne fait rien depuis 20 secondes ou regarde un autre onglet,
jamais pendant une partie ni sur un élément `data-unsaved`.

Comme sur le site d'origine, une seule fenêtre a la main (`js/live/windows.js`) : les autres s'arrêtent et proposent de se
reconnecter, sauf celle où une partie se joue. Cela ne concerne que les fenêtres d'un même navigateur.

## Connexion des joueurs

`controllers/etwin.mjs` suit le parcours OAuth 2 d'Eternaltwin : un `state` aléatoire, utilisable une seule fois, puis un jeton
qui sert une fois à lire l'id et le nom du joueur, et qui est aussitôt oublié, sauf si
le forum est relié (voir plus bas). Un bannissement sur Eternaltwin ne compte
donc qu'à la connexion suivante. Il n'y a pas d'inscription sur le site.

**Doubles comptes** : `game/traces.mjs` note, à chaque ouverture du site, le réseau du joueur et l'empreinte d'un repère que garde son
navigateur. `admin/doubles` montre les comptes qui en partagent un ; rien n'est décidé tout seul. Ces traces durent 90 jours.

## Forum relié à Eternaltwin

`CAFEJEUX_ETWIN_FORUM` nomme la section du forum d'Eternaltwin que montre la page Forum. Vide, le site garde son propre forum.

- **Lecture** : `game/etwin-forum.mjs` copie la section dans `forum_thread` et `forum_post`, et la relit quand un joueur ouvre le
  forum. Une page n'attend pas Eternaltwin plus d'une demi-seconde : elle montre sinon la dernière copie.
- **Écriture** : la connexion demande `forum:write`, et la session garde le jeton du joueur pour écrire en son nom. Eternaltwin doit
  d'abord permettre ce droit à l'application : sinon, plus personne ne peut se connecter.
- **Textes** : `game/marktwin.mjs` les traduit dans les deux sens. Un message écrit au Café y garde son texte d'origine.
- **Modération** : elle se fait sur Eternaltwin, et la copie suit. Les forums des tables restent sur le site.

## Administration

Les pages sont dans `controllers/admin/` et `templates/admin/`. Pour les autres joueurs, elles n'existent pas (404).

| Rôle | Nommé par | Peut ouvrir |
|---|---|---|
| Administrateur | `CAFEJEUX_ADMINISTRATORS`, sinon l'auteur du portage | tout |
| Modérateur | un administrateur sur le site, ou `CAFEJEUX_MODERATORS` | `admin/moderation` seulement |

- Personne ne devient administrateur depuis le site, et un administrateur ne peut y être ni banni, ni réduit au silence,
  ni supprimé.
- Chaque changement est une requête POST, écrite dans le journal avec `log()` (`game/staff.mjs`).
- `isOpenFor()` dit qui peut entrer. `requireVoice` garde les adresses qui publient un texte.
- Les peines d'un compte supprimé s'appliquent encore si la même personne revient.
- Les messages privés ne se lisent jamais, sauf si quelqu'un en signale un.

`LIMITS` (`game/players.mjs`) liste ce qu'un joueur ne peut pas faire trop souvent ; `limit()` l'applique à une adresse. Avant
d'ajouter une façon de joindre quelqu'un, demander à `areSeparated()` (`game/contacts.mjs`) si les deux joueurs se sont
bloqués.

## Pages et fragments

`public/js/legacy-client.js` est le client d'origine, compilé depuis Haxe par Motion Twin. Il n'est pas fait pour être
modifié. Il remplace quelques objets du navigateur, comme `Reflect`, dont les autres scripts doivent se passer.

Le serveur envoie la première page complète. Le client y charge ensuite les autres, en demandant des fragments, qui sont
des listes d'éléments XML :

| Élément | Effet |
|---|---|
| `<fill id="main"><![CDATA[…]]></fill>` | remplace le contenu d'un élément |
| `<load>game</load>` | demande un autre fragment |
| `<reboot/>` | recharge la page |
| `<style id="…" class="…"></style>` | change la classe d'un élément |
| `<back></back>` | fait du fragment l'accueil du site |

À retenir :

- Un fragment doit être du XML valide, sinon le client l'ignore. Les tests vérifient chaque réponse.
- **Une requête GET ne change jamais rien** : n'importe quel site peut ouvrir `https://<jeu>/#group/1/delete`, et le
  client demande alors ce fragment. `public/js/actions.js` ajoute `js.XmlHttp.act()`, qui envoie une requête POST ; dans
  les modèles, utiliser les macros `does` et `doesAfter`. `tests/server/crawl.test.js` suit tous les liens.
- `sameOrigin` refuse les requêtes POST venues d'ailleurs.
- Le client a besoin de `unsafe-inline` et `unsafe-eval` : la vraie protection est l'échappement. Ne jamais utiliser le
  filtre `raw` sur ce qui vient d'un joueur.
- Le client ignore presque tous les scripts des fragments. Les éléments personnalisés démarrent seuls :
  `<stage-player>`, `<home-animation>`, `<duel-table>`, `<duel-recording>`.
- Les paramètres peuvent être séparés par `;` : les lire avec `req.query` et `req.body`, des `Input` (`core/http.mjs`).

## Connexion en direct

Le client d'origine gardait une connexion ouverte avec Flash. Chaque page demande maintenant `GET /live` : toutes les 2
secondes quand un chat est à l'écran, toutes les 5 secondes sinon, plus rarement dans un onglet caché. Un joueur est en
ligne tant que son navigateur le fait. La requête donne le numéro du dernier message reçu : rien n'est perdu ni montré
deux fois.

| Fichier de `public/js/live/` | Rôle |
|---|---|
| `connection.js` | l'objet que le client d'origine attend dans `js.App.c` |
| `news.js` | demande les nouvelles, montre les annonces, les sucres, les défis et la file d'attente |
| `chat.js` | salles, présents et messages |
| `room-file.js` | messages échangés avec l'animation de la salle d'une table |
| `page.js` | le seul fichier qui touche au DOM |
| `text.js` | échappement : le client d'origine insère les noms en HTML |

## Animations et jeux

Les avatars, leur éditeur, les salles et les jeux étaient des fichiers Flash. Leurs programmes d'origine tournent
encore, sans rien de Flash dans le navigateur :

1. `public/animations/` contient les fichiers Flash de l'archive de Toad06, convertis une fois pour toutes : dessins dans
   `animation.json`, programmes dans `code.js`, et images.
2. `public/js/stage/` les joue sur un canvas.

Les noms comme `"}ZF-m"` viennent de Motion Twin, qui avait rendu ses programmes illisibles. Ces programmes sont tels que
Motion Twin les a écrits, sauf :

- **eXpanz** : la ligne blanche ne montre que ce que prend un clic, et toute la case réagit à la souris.
- **Marbils** : un clic sur la bille blanche n'est plus un tir perdu, mais un conseil.
- **Anticorp's** : pendant la pose, les clics traversent les cosmos ; la zone où poser est toujours montrée.
- **Salles** : un joueur peut rebouger plus vite, et l'éditeur déplace plusieurs meubles ensemble
  (`public/js/table/furniture-selection.js`).

| Fichier de `public/js/stage/` | Rôle |
|---|---|
| `element.js`, `screen.js` | élément `<stage-player>` : canvas, temps, souris, écran tactile et clavier |
| `stage.js` | une animation : ses images, ses programmes et ses événements |
| `library.js`, `drawings.js`, `bitmaps.js` | lecture de `public/animations/` |
| `nodes.js`, `texts.js` | arbre de ce qui est sur la scène |
| `renderer.js`, `filters.js`, `effects.js` | dessin de cet arbre |
| `looks.js`, `spares.js` | travail évité : images identiques, canvas réutilisés |
| `language.js` | différences entre le langage de Flash 8 et JavaScript |
| `types.js`, `faces.js`, `input.js`, `xml.js` | objets connus des programmes : `MovieClip`, `Key`, `BitmapData`… |
| `host.js` | ce que le site fait pour eux : requêtes, fonctions de la page |
| `platform.js` | ce que le moteur attend du navigateur ; les tests le remplacent |

- Le langage de Flash 8 n'est pas tout à fait JavaScript, et les jeux dépendent des différences : `null < 1` y est faux.
- Un programme sans fin bloquerait la page, et l'adversaire pourrait le provoquer. Chaque boucle convertie
  appelle donc `turn()`, et `Stage` arrête un programme qui tourne depuis 8 secondes, comme le faisait Flash.
- Une scène n'est redessinée que si son image change : un nœud appelle alors `touch()`.
- Le canvas a toujours un nombre entier de pixels par pixel de la scène, et le navigateur l'adapte à l'écran. Entre les
  deux, des lignes se verraient entre deux images côte à côte.
- `server/templates/modules.html.twig` liste les modules, pour que le navigateur les demande tous d'un coup. Un test vérifie la
  liste.

L'animation de l'accueil, `public/js/home-animation/`, est réécrite d'après `box_present.swf`, image par image.

## Jeux

Chaque joueur a un client, l'élément `<game-client>` de `public/js/play/client/`, qui remplace le chargeur d'origine.

| Fichier | Rôle |
|---|---|
| `game-client.js` | lance un jeu et lui donne le temps, sans toucher au DOM |
| `api.js` | fonctions du chargeur d'origine : messages, tours, couleurs, textes et victoire |
| `loading-screen.js`, `end-screen.js` | machine à café du chargement, et écran de fin |
| `haxe.js`, `depths.js`, `names.js` | classes communes aux jeux, ordre des clips, et noms illisibles |

`public/js/play/bridge.js` relie deux clients, sur la même page ou sur deux ordinateurs : voir
[PROTOCOLE.md](PROTOCOLE.md).

- `/local/{id}` : deux joueurs sur le même écran, sans le serveur.
- `game/{id}` : page d'un jeu sorti, pour un duel.
- `party/{id}/watch` : un duel en cours ou fini, pour tous les autres.

## Duels en ligne

Le serveur transmet les messages des jeux, une fois permis par le juge. Les navigateurs demandent des nouvelles chaque
seconde : un coup met au plus une seconde à arriver.

| Fichier de `public/js/duel/` | Rôle |
|---|---|
| `index.js` | élément `<duel-table>` : recherche d'un adversaire, puis partie |
| `game.js` | relie le pont, le serveur et la vue, sans toucher au DOM |
| `outbox.js` | envoie les messages dans l'ordre, et encore après une erreur de réseau |
| `replay.js` | applique les messages de l'adversaire à leur rythme |
| `view.js`, `panel.js` | affichage de la partie |
| `watch.js`, `spectator.js` | partie regardée par un spectateur |
| `wide.js`, `full-screen.js` | jeu agrandi dans la page, ou en plein écran |
| `robot-table.js` | robot à la place de l'adversaire |

- `game/matchmaker.mjs` réunit deux joueurs qui cherchent le même jeu, et tire au sort celui qui commence. Une option de jeu sert
  si les deux l'ont activée. Après 4 secondes au plus, l'adversaire peut venir de la file des joueurs sans sucre.
- `game/challenges.mjs` lance un duel entre deux joueurs d'accord : match amical, ou partie de leur table.
- `game/referee.mjs` garde les messages et passe le tour. Chaque joueur a 5 minutes pour toute la partie, comme sur le site
  d'origine. Les limites de temps sont vérifiées quand un joueur demande des nouvelles.
- `game/message-rules.mjs` refuse ce qu'aucun vrai jeu n'envoie. L'expérience, les points et les caps sont donnés à la fin.
- Une partie de moins de 30 secondes (réglage `shortest_game`) ne rapporte ni caps ni expérience, même contre un robot, mais
  compte pour les classements : partir vite ne prive pas l'adversaire de ses points. L'attente d'un joueur parti ne compte pas
  dans cette durée.
- Un joueur qui quitte la page, ou se tait 45 secondes, perd. La partie ne peut pas être reprise.
- Les messages sont gardés 30 jours. Un spectateur les reçoit avec 3 secondes de retard, depuis le début de la partie.
- Un texte écrit par un jeu peut venir de l'adversaire : `public/js/play/sanitize.js` ne garde que quelques balises.

`game/duel.mjs` décide de la fin selon ce que sait le juge :

| Le juge… | Fin de la partie |
|---|---|
| a vu la fin | son résultat, quoi que disent les joueurs |
| suit une partie qui continue | personne ne peut annoncer une victoire ; un joueur bloqué ne peut qu'abandonner |
| n'a pas suivi toute la partie | ce que disent les deux navigateurs |

Dans le dernier cas, une partie où les deux joueurs ne sont pas d'accord est **contestée** : personne ne gagne, chacun
retrouve son sucre, et `game/audit.mjs` montre aux administrateurs qui est souvent dans ce cas.

## Robots

Si le joueur l'accepte, un robot prend la place de l'adversaire quand personne ne vient après 5 secondes (réglage
`robot_delay`). Les joueurs de la file d'attente sont appelés au moins une seconde avant.

- Le joueur reste en attente pendant cette partie, tant qu'il clique au moins toutes les 5 minutes : `js/live/news.js` le dit au
  site (table `duel_standby`). Si quelqu'un arrive, tous ceux du même jeu le voient, et le premier qui clique joue avec
  lui. Un robot ne vient chez celui qui cherche qu'après 10 secondes, pour leur laisser le temps.
- Tout se passe dans le navigateur, avec un serveur en mémoire et un second client jamais dessiné. La partie ne coûte
  pas de sucre, ne donne pas d'expérience et n'apparaît pas dans l'historique.
- Le joueur choisit un robot facile, moyen ou difficile. Une victoire rapporte 1, 2 ou 3 caps selon ce niveau, noté au début de
  la partie, et 10 caps au plus par jour. Les administrateurs changent ces valeurs (réglages `robot_…`). Rien ne prouve cette
  victoire : garder la limite du jour basse.
- `public/js/play/robots/` a un fichier par jeu, dont la fonction `choose()` lit le programme et renvoie les coups à
  jouer. Son tableau `LEVELS` règle chaque niveau : coups d'avance, erreurs de visée, coups au hasard.
- Pour Anticorp's et Marbils, `miniwar-battle.js` et `marbil-table.js` refont la physique du programme : le robot essaie
  ses tirs avant de jouer. Un long calcul est un générateur, que `Robot` avance un peu à chaque image.
- Dans les tests, chaque robot joue une partie entière à chaque niveau, et le juge doit permettre tous ses coups.

## Juge

Un navigateur modifié peut envoyer un coup interdit, ou dire qu'il a gagné. `server/judge/` l'empêche : il joue chaque partie
avec le programme d'origine, une fois comme chaque joueur la voit, et ne permet que ce que ce programme aurait laissé
faire.

| Fichier | Rôle |
|---|---|
| `worker.js` | fil du juge, ouvert par `game/judge.mjs` |
| `court.js` | parties en cours, et réponse à chaque message |
| `match.js` | une partie : vérifie un coup, puis le donne aux deux programmes |
| `platform.js` | remplace le navigateur ; rien n'est dessiné |
| `rules/` | un fichier par jeu : si son programme permet un coup, et si le tour passe ensuite |

- **Le serveur tire le début de la partie** et le donne au premier joueur, qui ne peut rien envoyer d'autre.
- Un message refusé reçoit le statut 400 et n'est pas gardé. Après 5 refus, le juge n'écoute plus ce joueur.
- **Le juge ne garde rien** : il reçoit chaque fois tous les messages du duel. Relancé en pleine partie, il la rejoue et
  continue.
- **Le site marche sans lui** : s'il ne répond pas en 5 secondes, il est relancé, et les messages de cette partie sont
  transmis sans être vérifiés.
- Il garde au plus 100 parties en mémoire, et oublie celles où personne n'a joué depuis 15 minutes.

Ses limites :

- **Miniwar (Anticorp's) n'est pas jugé** : son sol est une image, que chaque navigateur dessine un peu différemment.
- Quelques nombres sont tirés pendant la partie, et un navigateur modifié peut les choisir : nouvelles pièces de
  Crumble, mitrailleuse et chat de Hordes.
- Dans Magmax, chaque navigateur connaît les cartes de l'adversaire.
- Dans Marbil, une bille peut être à 1 pixel au plus de celle du juge, car les calculs ne sont pas partout exactement
  les mêmes.
- Deux joueurs peuvent toujours se mettre d'accord sur le gagnant.

Pour juger un autre jeu, écrire ses règles dans `server/judge/rules/` et les ajouter à `index.js`.

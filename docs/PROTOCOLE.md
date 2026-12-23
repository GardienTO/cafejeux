# Messages des jeux

Les messages qu'échangent les jeux. Leurs fonctions viennent du chargeur d'origine de Motion Twin, que remplace
`public/js/play/client/`.

## Déroulement d'une partie

1. Le premier joueur choisit les données de départ, action `0`, d'où partent les deux jeux. En duel, c'est le serveur
   qui les tire s'il a un juge.
2. Le joueur actif envoie des actions. Les deux jeux les reçoivent, **même celui qui les a envoyées** : un jeu
   n'applique jamais un coup de lui-même.
3. À la fin du tour, l'autre joueur devient actif.
4. Le client qui détecte la victoire l'annonce. **Le serveur ne peut pas le croire** : c'est le juge qui sait comment la
   partie a fini. Sans lui, les deux clients doivent être d'accord.

Ce qu'un jeu reçoit attend dans une liste, qu'il bloque pendant ses animations : les coups s'appliquent un par un. La
liste est bloquée au départ, et chaque jeu l'ouvre quand il est prêt.

Un message est un tableau : la case 1 est le numéro de l'action, les champs suivent à partir de la case 2.

## Actions

| Jeu (id) | Actions et champs |
|---|---|
| Expanz (1) | 0 départ : équipe, cases · 1 poser : x, y · 2 étendre : couleur |
| Amonite (2) | 0 départ : équipe · 1 déplacer : xDépart, yDépart, xArrivée, yArrivée |
| Crumble (3) | 0 départ : équipe, grille, cartes · 1 prendre une carte : place · 2 jouer une carte : carte, x, y · 3 bouger : direction · 4 bouger deux fois : direction |
| Magmax (4) | 0 départ : type de grille, graine · 1 action : carte, blob, direction · 2 fin du tour : nombre de cartes à ajouter |
| Quat (5) | 0 départ · 1 poser : x, y, dx, dy |
| Miniwar (6) | 0 départ : niveau, graine · 1 poser : type, x, y · 2 suivant : rejouer · 3 jouer la pile : pile · 4 sauter : angle, force · 5 tirer : type, milieu, angle, force · 6 mine : n · 7 montrer l'arme : type, secret · 8 cacher l'arme · 9 se protéger |
| Marbil (7) | 0 départ : billes · 1 tirer : angle, force, billes |
| Ferme (8) | 0 départ : grille · 1 changer une case : x, y, barrière ajoutée |
| Trifus (9) | 0 départ : liste, graine · 1 carte : type, force, x, y |
| Hordes (11) | voir plus bas |
| Paturage (12) | 0 départ : plateau · 1 apparaître : x, y · 2 déplacer : x, y, direction |
| Boum (14) | 0 départ : carte · 1 envoyer le tour : pid, journal · 2 victoire |
| Utopiz (15) | 0 départ : équipe · 1 ajouter un bloc : type, bas · 2 dernier bloc : type, bas |

Les jeux portent ici le nom de leur fichier ; leur nom public est dans `server/resources/games.json`.

`server/resources/messages.json` donne le nombre de champs de chaque action et leurs valeurs possibles, et le serveur refuse le
reste. `"0..5"` est un nombre entier, `"[0..5]"` une liste de ces nombres, et `"any"` n'importe quoi dont les nombres ne
dépassent pas `largest`. `overlaps` marque les jeux qui envoient des messages hors de leur tour, `emptyTurns` ceux qui
peuvent finir un tour sans message. Savoir si les règles permettent un coup est le travail du juge.

### Hordes

| Action | Champs |
|---|---|
| 0 départ | grille, coups, coups adverses, options, options adverses, mode, tour des zombies, coups des zombies |
| 1 choisir une case | x, y, points, équipe, option |
| 2 lit | option |
| 3 mitrailleuse | x, y, option, équipe, touchés, ratés, cases touchées |
| 4 armageddon | x, y, option, équipe |
| 5 chat | x, y, option, équipe, tués |
| 6 pistolet, 7 sport-élec, 8 bouclier, 9 grand bouclier, 11 piège | x, y, option, équipe |
| 10 eau | aucun : comprise dans « choisir une case » |
| 12 attaque des zombies | o, informations, case jouée |
| 13 nouveau tour | aucun |

## Lien entre les deux jeux

`public/js/play/bridge.js` remplace le serveur de jeu d'origine. Sur un écran partagé, un seul pont sert les deux
clients. En ligne, chaque joueur a le sien : ce qu'il transmet est donné à celui de l'adversaire.

| Appelé par un client | Rôle |
|---|---|
| `isReady(player)` | dit si la partie peut commencer ; à redemander jusque-là |
| `start(game, player, data)` | donne les données de départ, renvoie celles à utiliser |
| `send(player, message, isTurnDone)` | envoie un message aux deux joueurs ; le tour passe si `isTurnDone` |
| `showColors(player, own, opponent)` | montre les couleurs, vues par ce joueur |
| `showInfos(player, html)` | remplace le panneau d'informations |
| `addMessage(player, html)` | ajoute une ligne aux messages |
| `win(player)`, `end()` | ce joueur a gagné ; l'écran de fin est affiché |

| Appelé par le pont | Rôle |
|---|---|
| `receive(isMine, message)` | un message, et s'il vient du joueur de ce client |
| `passTurn(player)` | le tour est passé |
| `stop(winner, isLate)` | finit la partie aussitôt : quelqu'un est parti, ou n'a plus de temps |

**Les deux jeux doivent recevoir les messages dans le même ordre.** Ils alternent presque toujours, mais Hordes finit
ses coups par un message envoyé après le tour, quand l'adversaire peut déjà jouer. C'est le joueur dont c'est le tour
qui décide : ce que l'autre envoie n'arrive à son propre jeu qu'une fois que ce joueur a répondu `["echo"]`, ou a passé
son tour sans l'avoir vu.

Un troisième client peut regarder, avec le numéro `3`. Il voit la partie comme le second joueur, sans pouvoir jouer. Son
pont reçoit les messages des deux joueurs, et les range de la même façon.

## Duels en ligne

Tout ce qu'un client fait d'un coup part en un seul message JSON, `[delay, items]` :

- `delay` : millisecondes depuis le dernier échange. L'adversaire attend autant avant d'appliquer le message, pour que
  les animations ne se chevauchent pas ;
- `items` : une liste d'éléments parmi ceux-ci.

| Élément | Sens |
|---|---|
| `["init", message, seeds]` | données de départ, envoyées par le premier joueur ; lance les chronos |
| `["set", "turn", player]` | passe le tour |
| `["data", message, true]` | dernier message d'un tour, après l'élément précédent ; peut être null |
| `["data", message, null]` | autre message du jeu |
| `["echo"]` | le plus ancien message envoyé hors de son tour par l'adversaire est arrivé ici |

Un joueur envoie au plus 1 000 messages de 15 000 octets, et 200 000 octets en tout, bien plus que les plus longues
parties. Les enregistrements de la première version du site ont d'autres éléments `set`, qui sont ignorés.

| Requête | Effet |
|---|---|
| `POST /duel/search/{game}` | cherche un adversaire, à répéter ; renvoie le duel, ou null |
| `POST /duel/search/cancel` | arrête de chercher |
| `GET /duel/{id}?from=<n>` | messages de l'adversaire à partir du numéro `n`, et état de la partie |
| `POST /duel/{id}/messages/{n}` | envoie le message numéro `n` ; l'envoyer deux fois ne change rien |
| `POST /duel/{id}/claim/won`, `not-won` | annonce le résultat |
| `POST /duel/{id}/claim/broken` | un coup a bloqué le jeu de ce joueur : personne ne gagne |
| `POST /duel/{id}/leave` | abandonne |
| `GET /party/{id}/messages?from=<n>` | `[seat, time, message]` des deux joueurs, pour un spectateur |

Avec un [juge](ARCHITECTURE.md#juge) :

- le duel du premier joueur a un champ `start`, le texte d'un objet avec `data` et `seeds` ; l'élément `init` doit
  contenir les mêmes valeurs ;
- un message interdit par les règles reçoit le statut 400, comme ceux de mauvaise forme, et n'est pas gardé ;
- `claim/broken` revient à abandonner si tous les coups étaient permis.

## Questions au juge

`server/game/judge.mjs` pose deux questions au juge.

| Question | Donne | Réponse |
|---|---|---|
| `start` | `game`, `options` | `data` et `seeds`, comme dans l'élément `init` |
| `rule` | `duel`, `game`, `options`, `start`, `messages` | `verdict` sur le dernier message, et `result` |

- `start` est la réponse à la première question, en JSON. `messages` contient `[seat, payload]` pour tous les messages des deux
  joueurs, dans l'ordre où le serveur les a reçus. `payload` est aussi un texte : `[delay, items]`.
- `verdict` vaut `allowed`, `refused`, ou `unknown` quand le juge ne connaît pas ce jeu ou n'a pas pu le suivre.
- `result` est la place du gagnant, `0` pour un match nul, et `null` tant que la partie continue.

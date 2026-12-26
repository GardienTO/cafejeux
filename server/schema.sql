-- Schéma de la base, appliqué par « npm run db:sync » avant chaque nouvelle version. Tout est « IF NOT EXISTS » : une base
-- existante ne perd rien. Une nouvelle colonne s'ajoute à la fin, par « ALTER TABLE … ADD COLUMN IF NOT EXISTS ».
-- Les temps en BIGINT sont en millisecondes depuis 1970, les jours en texte, comme « 2026-01-10 ».

-- `id` : empreinte du cookie. Une copie de la base ne permet donc pas d'entrer à la place d'un joueur.
CREATE TABLE IF NOT EXISTS session (
  id VARCHAR(64) PRIMARY KEY,
  data JSONB NOT NULL,
  expires_at BIGINT NOT NULL
);
CREATE INDEX IF NOT EXISTS session_expires ON session (expires_at);

-- Numéros des lignes qui ont besoin d'un id court.
CREATE TABLE IF NOT EXISTS sequence (
  name VARCHAR(16) PRIMARY KEY,
  value INTEGER NOT NULL
);

-- `number` : numéro public, dans des adresses comme user/12. `sponsor_sugar` : sucres que le parrain a reçus pour lui.
-- Le sucre roux est gardé jusqu'à son usage ; le blanc est celui du jour, dans daily_drink.
CREATE TABLE IF NOT EXISTS player (
  id VARCHAR(36) PRIMARY KEY,
  number INTEGER,
  display_name VARCHAR(64) NOT NULL,
  avatar_gfx VARCHAR(64),
  avatar_gender VARCHAR(6),
  birthday VARCHAR(10),
  city VARCHAR(50) NOT NULL DEFAULT '',
  created_at BIGINT NOT NULL,
  last_sign_in_at BIGINT NOT NULL,
  seen_at BIGINT NOT NULL DEFAULT 0,
  sound_enabled BOOLEAN NOT NULL DEFAULT false,
  disabled_options VARCHAR(255) NOT NULL DEFAULT '',
  friendly_observable BOOLEAN NOT NULL DEFAULT true,
  contacts_only BOOLEAN NOT NULL DEFAULT false,
  bought_sugar INTEGER NOT NULL DEFAULT 0,
  caps INTEGER NOT NULL DEFAULT 0,
  last_round_day VARCHAR(10),
  sponsor_id VARCHAR(36),
  sponsor_sugar INTEGER NOT NULL DEFAULT 0,
  is_moderator BOOLEAN NOT NULL DEFAULT false,
  banned_until BIGINT NOT NULL DEFAULT 0,
  ban_reason VARCHAR(255) NOT NULL DEFAULT '',
  muted_until BIGINT NOT NULL DEFAULT 0,
  staff_note TEXT NOT NULL DEFAULT ''
);
CREATE UNIQUE INDEX IF NOT EXISTS player_number ON player (number);
CREATE INDEX IF NOT EXISTS player_sponsor ON player (sponsor_id);

CREATE TABLE IF NOT EXISTS daily_drink (
  player_id VARCHAR(36) NOT NULL REFERENCES player (id) ON DELETE CASCADE,
  day VARCHAR(10) NOT NULL,
  drink_id SMALLINT NOT NULL,
  free_sugar INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (player_id, day)
);

-- Boissons, encres et options de jeu, achetées une seule fois. Les ids sont ceux de server/resources/shop.json.
CREATE TABLE IF NOT EXISTS player_item (
  player_id VARCHAR(36) NOT NULL REFERENCES player (id) ON DELETE CASCADE,
  item_id INTEGER NOT NULL,
  PRIMARY KEY (player_id, item_id)
);

-- `model` est le numéro connu de rooms.swf.
CREATE TABLE IF NOT EXISTS furniture (
  id INTEGER PRIMARY KEY,
  player_id VARCHAR(36) NOT NULL REFERENCES player (id) ON DELETE CASCADE,
  model SMALLINT NOT NULL,
  table_id INTEGER
);
CREATE INDEX IF NOT EXISTS furniture_player ON furniture (player_id);
CREATE INDEX IF NOT EXISTS furniture_table ON furniture (table_id);

-- Amis, et joueurs dont les messages et les défis sont refusés.
CREATE TABLE IF NOT EXISTS contact (
  player_id VARCHAR(36) NOT NULL REFERENCES player (id) ON DELETE CASCADE,
  other_id VARCHAR(36) NOT NULL REFERENCES player (id) ON DELETE CASCADE,
  kind VARCHAR(8) NOT NULL,
  PRIMARY KEY (player_id, other_id)
);

-- `rating` est null avant la première partie au bar.
CREATE TABLE IF NOT EXISTS score (
  player_id VARCHAR(36) NOT NULL REFERENCES player (id) ON DELETE CASCADE,
  game_id SMALLINT NOT NULL,
  experience INTEGER NOT NULL DEFAULT 0,
  rating INTEGER,
  PRIMARY KEY (player_id, game_id)
);
CREATE INDEX IF NOT EXISTS score_rating ON score (game_id, rating);

-- Nombre de fois que chaque joueur a fait quelque chose récemment : voir LIMITS dans game/players.mjs.
CREATE TABLE IF NOT EXISTS player_usage (
  player_id VARCHAR(36) NOT NULL REFERENCES player (id) ON DELETE CASCADE,
  action VARCHAR(16) NOT NULL,
  started_at BIGINT NOT NULL,
  uses INTEGER NOT NULL,
  PRIMARY KEY (player_id, action)
);

-- Traces de connexion, pour repérer les doubles comptes. `device` : empreinte d'un repère gardé par le navigateur.
CREATE TABLE IF NOT EXISTS player_trace (
  player_id VARCHAR(36) NOT NULL REFERENCES player (id) ON DELETE CASCADE,
  network VARCHAR(45) NOT NULL,
  device VARCHAR(64) NOT NULL,
  browser VARCHAR(40) NOT NULL,
  seen_at BIGINT NOT NULL,
  PRIMARY KEY (player_id, network, device)
);
CREATE INDEX IF NOT EXISTS player_trace_seen ON player_trace (seen_at);

-- Peines des comptes supprimés, retrouvées si le joueur revient.
CREATE TABLE IF NOT EXISTS penalty (
  player_id VARCHAR(36) PRIMARY KEY,
  banned_until BIGINT NOT NULL,
  ban_reason VARCHAR(255) NOT NULL,
  muted_until BIGINT NOT NULL
);

-- Les colonnes en 1 sont celles du joueur qui commence, en 2 celles de l'autre. `kind` : bar, friendly ou table.
-- `options` : options communes aux deux joueurs, comme « 1,0,1 ». `paid1` : sucre utilisé, null si la partie est gratuite.
-- `start_data` : début tiré par le serveur, `{"data": ..., "seeds": ...}`. `is_recorded` : les messages sont encore là.
-- `is_checked` : vrai tant que le juge a suivi toute la partie et permis chaque coup. `result` : fin vue par le juge,
-- place du gagnant, 0 pour un match nul, null avant.
CREATE TABLE IF NOT EXISTS duel (
  id VARCHAR(32) PRIMARY KEY,
  game_id SMALLINT NOT NULL,
  kind VARCHAR(8) NOT NULL DEFAULT 'bar',
  table_id INTEGER,
  options VARCHAR(16) NOT NULL DEFAULT '',
  player1_id VARCHAR(36) NOT NULL REFERENCES player (id) ON DELETE CASCADE,
  player2_id VARCHAR(36) NOT NULL REFERENCES player (id) ON DELETE CASCADE,
  paid1 VARCHAR(8),
  paid2 VARCHAR(8),
  created_at BIGINT NOT NULL,
  start_data TEXT,
  turn SMALLINT NOT NULL DEFAULT 1,
  turn_started_at BIGINT,
  time1 BIGINT NOT NULL,
  time2 BIGINT NOT NULL,
  seen1_at BIGINT,
  seen2_at BIGINT,
  claim1 BOOLEAN,
  claim2 BOOLEAN,
  ended_at BIGINT,
  end_reason VARCHAR(16),
  winner SMALLINT,
  is_recorded BOOLEAN NOT NULL DEFAULT true,
  is_checked BOOLEAN NOT NULL DEFAULT false,
  result SMALLINT
);
ALTER TABLE duel ADD COLUMN IF NOT EXISTS is_short BOOLEAN NOT NULL DEFAULT false;
CREATE INDEX IF NOT EXISTS duel_player1 ON duel (player1_id, ended_at);
CREATE INDEX IF NOT EXISTS duel_player2 ON duel (player2_id, ended_at);
CREATE INDEX IF NOT EXISTS duel_table ON duel (table_id);
CREATE INDEX IF NOT EXISTS duel_running ON duel (ended_at, kind);
CREATE INDEX IF NOT EXISTS duel_recorded ON duel (created_at) WHERE is_recorded;

-- Ce que chaque joueur a envoyé, numéroté depuis 0, en JSON gardé tel quel.
CREATE TABLE IF NOT EXISTS duel_message (
  duel_id VARCHAR(32) NOT NULL REFERENCES duel (id) ON DELETE CASCADE,
  seat SMALLINT NOT NULL,
  position INTEGER NOT NULL,
  payload TEXT NOT NULL,
  sent_at BIGINT NOT NULL DEFAULT 0,
  PRIMARY KEY (duel_id, seat, position)
);

-- Une ligne par jeu suffit : le suivant joue contre celui qui attend.
CREATE TABLE IF NOT EXISTS duel_search (
  game_id SMALLINT PRIMARY KEY,
  player_id VARCHAR(36) NOT NULL REFERENCES player (id) ON DELETE CASCADE,
  started_at BIGINT NOT NULL DEFAULT 0,
  seen_at BIGINT NOT NULL
);

-- Joueurs sans sucre, qui attendent quelqu'un au bar.
CREATE TABLE IF NOT EXISTS duel_queue (
  player_id VARCHAR(36) PRIMARY KEY REFERENCES player (id) ON DELETE CASCADE,
  joined_at BIGINT NOT NULL,
  seen_at BIGINT NOT NULL
);

-- Caps gagnés contre les robots. `started_at` : dernière partie qui n'a encore rien rapporté. `caps` : ceux de `day`. `level` : 0 facile, 1 moyen, 2 difficile.
CREATE TABLE IF NOT EXISTS robot_prize (
  player_id VARCHAR(36) PRIMARY KEY REFERENCES player (id) ON DELETE CASCADE,
  started_at BIGINT,
  day VARCHAR(10) NOT NULL,
  caps INTEGER NOT NULL
);
ALTER TABLE robot_prize ADD COLUMN IF NOT EXISTS level SMALLINT NOT NULL DEFAULT 0;

-- Défis, supprimés une fois acceptés. `answer` : texte d'un refus, gardé jusqu'à sa lecture.
CREATE TABLE IF NOT EXISTS challenge (
  id INTEGER PRIMARY KEY,
  player_id VARCHAR(36) NOT NULL REFERENCES player (id) ON DELETE CASCADE,
  opponent_id VARCHAR(36) NOT NULL REFERENCES player (id) ON DELETE CASCADE,
  game_id SMALLINT NOT NULL,
  table_id INTEGER,
  sent_at BIGINT NOT NULL,
  answer VARCHAR(100)
);
CREATE INDEX IF NOT EXISTS challenge_player ON challenge (player_id);
CREATE INDEX IF NOT EXISTS challenge_opponent ON challenge (opponent_id);

-- `games` : ids des jeux du classement interne, séparés par des virgules.
-- `room` : disposition des meubles enregistrée par rooms.swf, vide pour celle de départ.
CREATE TABLE IF NOT EXISTS game_table (
  id INTEGER PRIMARY KEY,
  owner_id VARCHAR(36) NOT NULL REFERENCES player (id) ON DELETE CASCADE,
  name VARCHAR(40) NOT NULL,
  created_at BIGINT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  logo VARCHAR(255) NOT NULL DEFAULT '',
  accepts_everybody BOOLEAN NOT NULL DEFAULT true,
  games VARCHAR(100) NOT NULL,
  ranking_since BIGINT NOT NULL,
  room TEXT NOT NULL DEFAULT '',
  advert VARCHAR(255) NOT NULL DEFAULT '',
  advert_at BIGINT NOT NULL DEFAULT 0
);

-- `is_pending` : demande d'entrée sans réponse. `rights` : noms séparés par des virgules. `seat` : place dans la salle,
-- comme « 12,4 », null à la porte.
CREATE TABLE IF NOT EXISTS table_member (
  table_id INTEGER NOT NULL REFERENCES game_table (id) ON DELETE CASCADE,
  player_id VARCHAR(36) NOT NULL REFERENCES player (id) ON DELETE CASCADE,
  joined_at BIGINT NOT NULL,
  is_pending BOOLEAN NOT NULL DEFAULT false,
  rights VARCHAR(120) NOT NULL DEFAULT '',
  watches_chat BOOLEAN NOT NULL DEFAULT true,
  seat VARCHAR(7),
  PRIMARY KEY (table_id, player_id)
);
CREATE INDEX IF NOT EXISTS table_member_player ON table_member (player_id);

-- `room` : « group_ » et le numéro d'une table, ou « party_ » et l'id d'un duel. `kind` : voir game/chat.mjs.
CREATE TABLE IF NOT EXISTS chat_message (
  id INTEGER PRIMARY KEY,
  room VARCHAR(48) NOT NULL,
  player_id VARCHAR(36) NOT NULL REFERENCES player (id) ON DELETE CASCADE,
  kind VARCHAR(8) NOT NULL,
  content VARCHAR(255) NOT NULL,
  ink SMALLINT NOT NULL,
  sent_at BIGINT NOT NULL
);
CREATE INDEX IF NOT EXISTS chat_message_room ON chat_message (room, id);

-- Messages privés. `kind` : voir game/messages.mjs. Le contenu des lettres du café est en JSON, pour leur modèle, et
-- `author_id` peut alors être null.
CREATE TABLE IF NOT EXISTS private_message (
  id INTEGER PRIMARY KEY,
  kind VARCHAR(16) NOT NULL DEFAULT 'text',
  recipient_id VARCHAR(36) NOT NULL REFERENCES player (id) ON DELETE CASCADE,
  author_id VARCHAR(36) REFERENCES player (id) ON DELETE CASCADE,
  subject VARCHAR(60) NOT NULL,
  content TEXT NOT NULL,
  sent_at BIGINT NOT NULL,
  is_read BOOLEAN NOT NULL DEFAULT false,
  is_answered BOOLEAN NOT NULL DEFAULT false
);
CREATE INDEX IF NOT EXISTS private_message_recipient ON private_message (recipient_id, id);

-- Lettres reçues une seule fois, même supprimées.
CREATE TABLE IF NOT EXISTS player_letter (
  player_id VARCHAR(36) NOT NULL REFERENCES player (id) ON DELETE CASCADE,
  kind VARCHAR(16) NOT NULL,
  PRIMARY KEY (player_id, kind)
);

-- Un sujet est dans un forum public, ou celui d'une table, qui n'en a qu'un.
CREATE TABLE IF NOT EXISTS forum_thread (
  id INTEGER PRIMARY KEY,
  forum_id SMALLINT,
  table_id INTEGER UNIQUE,
  author_id VARCHAR(36) NOT NULL REFERENCES player (id) ON DELETE CASCADE,
  title VARCHAR(40) NOT NULL,
  is_pinned BOOLEAN NOT NULL DEFAULT false,
  is_locked BOOLEAN NOT NULL DEFAULT false
);
CREATE INDEX IF NOT EXISTS forum_thread_forum ON forum_thread (forum_id);

CREATE TABLE IF NOT EXISTS forum_post (
  id INTEGER PRIMARY KEY,
  thread_id INTEGER NOT NULL REFERENCES forum_thread (id) ON DELETE CASCADE,
  author_id VARCHAR(36) NOT NULL REFERENCES player (id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  posted_at BIGINT NOT NULL
);
CREATE INDEX IF NOT EXISTS forum_post_thread ON forum_post (thread_id, id);

-- Dernier message vu par un joueur dans chaque sujet, et sujets favoris.
CREATE TABLE IF NOT EXISTS forum_reading (
  player_id VARCHAR(36) NOT NULL REFERENCES player (id) ON DELETE CASCADE,
  thread_id INTEGER NOT NULL REFERENCES forum_thread (id) ON DELETE CASCADE,
  last_post_id INTEGER NOT NULL DEFAULT 0,
  is_bookmarked BOOLEAN NOT NULL DEFAULT false,
  PRIMARY KEY (player_id, thread_id)
);

CREATE TABLE IF NOT EXISTS news (
  id INTEGER PRIMARY KEY,
  title VARCHAR(80) NOT NULL,
  content TEXT NOT NULL,
  picture VARCHAR(16) NOT NULL,
  published_at BIGINT NOT NULL
);

-- Réglages changés par les administrateurs : voir game/settings.mjs.
CREATE TABLE IF NOT EXISTS setting (
  name VARCHAR(32) PRIMARY KEY,
  value TEXT NOT NULL
);

-- Messages signalés. `source` : ce qui est signalé, comme « post 12 », une fois par joueur. `handled_at` est null tant
-- que personne ne s'en est occupé.
CREATE TABLE IF NOT EXISTS report (
  id INTEGER PRIMARY KEY,
  reporter_id VARCHAR(36) NOT NULL REFERENCES player (id) ON DELETE CASCADE,
  author_id VARCHAR(36) NOT NULL REFERENCES player (id) ON DELETE CASCADE,
  source VARCHAR(40),
  context VARCHAR(120) NOT NULL,
  content TEXT NOT NULL,
  sent_at BIGINT NOT NULL,
  handled_at BIGINT
);
CREATE INDEX IF NOT EXISTS report_handled ON report (handled_at, id);
CREATE UNIQUE INDEX IF NOT EXISTS report_source ON report (reporter_id, source);

-- Journal de l'administration. Il garde les noms, car les joueurs peuvent être supprimés ensuite.
CREATE TABLE IF NOT EXISTS staff_log (
  id INTEGER PRIMARY KEY,
  author VARCHAR(64) NOT NULL,
  player_id VARCHAR(36),
  player_name VARCHAR(64),
  summary TEXT NOT NULL,
  done_at BIGINT NOT NULL
);
CREATE INDEX IF NOT EXISTS staff_log_player ON staff_log (player_id, id);

-- Joueurs qui attendent quelqu'un en jouant contre un robot. `declined_id` est le dernier avec qui ils n'ont pas voulu jouer.
CREATE TABLE IF NOT EXISTS duel_standby (
  player_id VARCHAR(36) PRIMARY KEY REFERENCES player (id) ON DELETE CASCADE,
  game_id SMALLINT NOT NULL,
  seen_at BIGINT NOT NULL,
  declined_id VARCHAR(36) REFERENCES player (id) ON DELETE SET NULL
);

-- Copie du forum d'Eternaltwin (game/etwin-forum.mjs). `author_id` est null quand l'auteur n'est jamais venu au Café : son nom est
-- dans `author_name`. `etwin_state` et `etwin_revision` disent si la copie est à jour.
ALTER TABLE forum_thread ADD COLUMN IF NOT EXISTS etwin_id VARCHAR(36) UNIQUE;
ALTER TABLE forum_thread ADD COLUMN IF NOT EXISTS etwin_state VARCHAR(64) NOT NULL DEFAULT '';
ALTER TABLE forum_thread ADD COLUMN IF NOT EXISTS author_name VARCHAR(64) NOT NULL DEFAULT '';
ALTER TABLE forum_thread ALTER COLUMN author_id DROP NOT NULL;
ALTER TABLE forum_thread ALTER COLUMN title TYPE VARCHAR(80);
ALTER TABLE forum_post ADD COLUMN IF NOT EXISTS etwin_id VARCHAR(36) UNIQUE;
ALTER TABLE forum_post ADD COLUMN IF NOT EXISTS etwin_revision VARCHAR(36);
ALTER TABLE forum_post ADD COLUMN IF NOT EXISTS author_name VARCHAR(64) NOT NULL DEFAULT '';
ALTER TABLE forum_post ALTER COLUMN author_id DROP NOT NULL;

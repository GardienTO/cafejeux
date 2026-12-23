/**
 * Lien avec l'animation « rooms », qui dessine une table et ses occupants. Elle appelle
 * haxe.remoting.FlashJsConnection.flashCall(), et donne ses fonctions par flashJsRemotingCall(). Leurs noms ont été
 * brouillés par Motion Twin à la création du fichier.
 */
const PREFIX = '_cj_chat_';
const FROM_FILE = { ready: 'api.}tepB', moved: 'api.;P4,A(', load: 'api.{}B5' };
const TO_FILE = {
	users: 'api.;jj6_',
	join: 'api.4yK+C(',
	leave: 'api.8nW2l',
	speak: 'api.+oD9l',
	move: 'api.;*80C(',
	highlight: 'api.6{+-e',
	unhighlight: 'api.5H{2L',
};
/** null, au format de Haxe. */
const NOTHING = 'n';

export class RoomFile {
	#haxe;
	#types;
	#find;
	#room = null;

	/**
	 * `haxe` est la bibliothèque du client d'origine, `types` porte ses énumérations _ChatMessage et _ChatCommand, et
	 * `find` rend l'élément du fichier.
	 */
	constructor({ haxe, types, find }) {
		this.#haxe = haxe;
		this.#types = types;
		this.#find = find;
	}

	install({ onReady, onMove, onLoad }) {
		const connection = this.#haxe.remoting.FlashJsConnection;
		const original = connection.flashCall;
		connection.flashCall = (element, name, path, parameters) => {
			if (!name.startsWith(PREFIX)) {
				return original(element, name, path, parameters);
			}
			const room = name.slice(PREFIX.length);
			if (path === FROM_FILE.ready) {
				this.#room = room;
				// Le fichier ne peut pas être appelé avant d'avoir reçu cette réponse.
				setTimeout(() => onReady(room), 0);
			} else if (path === FROM_FILE.moved) {
				onMove(room, this.#haxe.Unserializer.run(parameters)[0]);
			} else if (path === FROM_FILE.load) {
				onLoad(this.#haxe.Unserializer.run(parameters)[0]);
			}
			return NOTHING;
		};
	}

	close() {
		this.#room = null;
	}

	showUsers(users) {
		this.#call(TO_FILE.users, [users.map(describe)]);
	}

	join(user) {
		this.#call(TO_FILE.join, [describe(user)]);
	}

	leave(number) {
		this.#call(TO_FILE.leave, [number]);
	}

	move(number, seat) {
		this.#call(TO_FILE.move, [number, seat]);
	}

	speak(message) {
		const { _ChatMessage: type, _ChatCommand: command } = this.#types;
		let bubble;
		if (message.kind === 'msg') {
			bubble = type._Message(message.html, message.ink);
		} else if (message.kind === 'speech') {
			bubble = type._Speech(message.html);
		} else {
			bubble = type._Command(command[`_${message.kind}`]);
		}
		this.#call(TO_FILE.speak, [message.number, bubble]);
	}

	highlight(number, isOn) {
		this.#call(isOn ? TO_FILE.highlight : TO_FILE.unhighlight, [number]);
	}

	#call(path, parameters) {
		if (this.#room === null) {
			return;
		}
		try {
			this.#find()?.call('flashJsRemotingCall', PREFIX + this.#room, path, this.#haxe.Serializer.run(parameters));
		} catch {
			// Le chat marche sans le dessin.
		}
	}
}

function describe({ number, name, gfx, drink, seat }) {
	return { _u: { _uid: number, _name: name }, _g: gfx, _d: drink, _s: false, _m: seat };
}

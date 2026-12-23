/**
 * Chats des tables et de la partie en cours. Une salle est « group_ » suivi du numéro d'une table, ou « party_ » suivi
 * de l'id d'une partie. Comme dans le client d'origine, les macros reçoivent les joueurs sous la forme { _u: { _uid,
 * _name } }.
 */
import { escape, hour } from './text.js';

const MAX_KEPT = 60;
const BAR_MS = 8_000;

export class Chat {
	#client;
	#page;
	#file;
	#server;
	/** Par nom : { id, title, watched, users, messages } */
	#rooms = new Map();
	#inks = new Map();
	#blocked = new Set();
	#shown = null;
	/** Où le joueur s'est déplacé, par salle, tant que le site ne le sait pas. */
	#seats = new Map();
	#isMoving = false;
	#me;

	constructor({ client, page, file, server, me }) {
		this.#client = client;
		this.#page = page;
		this.#file = file;
		this.#server = server;
		this.#me = me;
	}

	get shown() {
		return this.#shown;
	}

	get party() {
		return this.#shown?.startsWith('party_') ? this.#shown.slice('party_'.length) : null;
	}

	show(name) {
		const room = this.#room(name);
		this.#shown = name;
		this.#page.showInk(this.ink(name));
		// Le joueur a pu acheter des encres depuis la dernière fois.
		this.#page.forgetSmileys(name);
		room.messages.forEach(message => this.#print(name, message, true));
		if (room.users.length > 0) {
			this.#welcome(name);
		}
	}

	hide(name) {
		if (this.#shown === name) {
			this.#shown = null;
			this.#file.close();
		}
	}

	draw(name) {
		if (name === this.#shown) {
			this.#file.showUsers(this.#room(name).users);
		}
	}

	/** Une demande à la fois, avec la dernière place : une plus ancienne ne doit pas arriver après. */
	async move(name, seat) {
		const me = this.#room(name).users.find(({ number }) => number === this.#me);
		if (me) {
			me.seat = seat;
		}
		this.#seats.set(name, seat);
		if (this.#isMoving) {
			return;
		}
		this.#isMoving = true;
		// Les places ajoutées entre-temps partent aussi.
		for (const [room, last] of this.#seats) {
			this.#seats.delete(room);
			try {
				await this.#server.move(room, last);
			} catch {
				// Le prochain déplacement dira où est le joueur.
			}
		}
		this.#isMoving = false;
	}

	async say(name, text) {
		const answer = await this.#server.say(name, text, this.ink(name));
		if (answer) {
			this.#page.showFragment(answer);
		}
	}

	ink(name) {
		return this.#inks.get(name) ?? 0;
	}

	setInk(name, ink) {
		this.#inks.set(name, ink);
	}

	watch(name, isWatched) {
		this.#room(name).watched = isWatched;
	}

	block(numbers) {
		this.#blocked = new Set(numbers);
	}

	addBlocked(number) {
		this.#blocked.add(number);
	}

	removeBlocked(number) {
		this.#blocked.delete(number);
	}

	users(name) {
		return this.#room(name).users.map(asUser);
	}

	highlight(name, number, isOn) {
		if (name === this.#shown) {
			this.#file.highlight(number, isOn);
		}
	}

	update(tables) {
		for (const { id, name: title, watched, users } of tables) {
			const name = `group_${id}`;
			const room = this.#room(name);
			const isFirst = room.users.length === 0;
			const before = new Map(room.users.map(user => [user.number, user]));
			Object.assign(room, { id, title, watched, users });
			if (name !== this.#shown) {
				continue;
			}
			if (isFirst) {
				this.#welcome(name);
				this.#file.showUsers(users);
				continue;
			}
			for (const user of users) {
				const known = before.get(user.number);
				before.delete(user.number);
				if (known === undefined) {
					this.#file.join(user);
					this.#print(name, { kind: 'join', user });
				} else if (user.number !== this.#me && user.seat !== known.seat && user.seat !== null) {
					this.#file.move(user.number, user.seat);
				}
			}
			for (const user of before.values()) {
				this.#file.leave(user.number);
				this.#print(name, { kind: 'leave', user });
			}
		}
	}

	/** `isOld` : messages envoyés avant l'ouverture de la page. */
	receive(messages, isOld) {
		for (const message of messages) {
			if (this.#blocked.has(message.number)) {
				continue;
			}
			const room = this.#room(message.room);
			room.messages.push(message);
			room.messages.splice(0, room.messages.length - MAX_KEPT);
			if (!isOld && message.number !== this.#me && (message.room === this.#shown || room.watched)) {
				this.#page.playSound('_NewMail');
			}
			if (message.room === this.#shown) {
				this.#print(message.room, message, isOld);
				if (!isOld) {
					this.#file.speak(message);
				}
			} else if (!isOld && room.watched && message.html !== '' && message.number !== this.#me) {
				this.#client.headBar(
					'chat@msg.bar',
					{ _p: { _id: room.id, _title: escape(room.title) }, _u: { _name: escape(message.name) }, _s: message.html },
					BAR_MS,
				);
			}
		}
	}

	#room(name) {
		if (!this.#rooms.has(name)) {
			this.#rooms.set(name, { id: null, title: '', watched: false, users: [], messages: [] });
		}
		return this.#rooms.get(name);
	}

	/** El Papa dit qui est là. */
	#welcome(name) {
		const others = this.#room(name).users.filter(({ number }) => number !== this.#me);
		this.#page.addLine(this.#client.applyTpl('chat@userlist', { _room: name, _list: others.map(asUser) }));
	}

	#print(name, message, isOld = false) {
		this.#page.addLine(this.#render(name, message), isOld);
	}

	#render(room, message) {
		const { kind } = message;
		if (kind === 'join' || kind === 'leave') {
			return this.#client.applyTpl(`chat@${kind}`, { _room: room, ...asUser(message.user) });
		}
		const author = this.#client.applyTpl('chat@cmd', { _room: room, ...asUser(message) });
		if (kind === 'msg') {
			return this.#client.applyTpl('chat@msg', {
				_c: message.ink,
				_stranger: false,
				_time: hour(message.at),
				_user: author,
				_s: message.html,
			});
		}
		return kind === 'speech'
			? this.#client.applyTpl('chat@speech', { _user: author, _s: message.html })
			: this.#client.applyTpl(`chat@cmd_${kind}`, { _user: author, _uid: message.number });
	}
}

function asUser({ number, name }) {
	return { _u: { _uid: number, _name: escape(name) } };
}

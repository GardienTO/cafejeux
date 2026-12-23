// Listes d'objets échangées avec l'animation de la salle, au format « PersistCodec » de Motion Twin : les valeurs sont écrites bit par
// bit, six bits font un caractère, et les quatre derniers caractères sont une somme de contrôle. Les noms des champs sont écrits une
// fois, puis remplacés par leur numéro. Seuls les types de cette animation sont acceptés : null, entiers, textes, listes et objets.
const ALPHABET = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-_';
const MAX_LENGTH = 100_000;

export class InvalidRoomError extends Error {}

const isPlain = text => /^[\w-]*$/.test(text);

class Codec {
	#text;
	#position = 0;
	#buffer = 0;
	#bits = 0;
	#checksum = 0;
	#fields = [];
	/** Nombre de bits d'un champ, et nombre de champs qui le fait grandir. */
	#fieldBits = 0;
	#nextGrowth = 1;

	constructor(text = '') { this.#text = text; }

	write(value, size) {
		this.#buffer = this.#buffer << size | value;
		this.#bits += size;
		while (this.#bits >= 6) {
			this.#bits -= 6;
			const character = this.#buffer >> this.#bits & 0x3F;
			this.#text += ALPHABET[character];
			this.#count(character);
		}
		this.#buffer &= (1 << this.#bits) - 1;
	}
	read(size) {
		while (this.#bits < size) {
			if (this.#position >= this.#text.length) throw new InvalidRoomError('Texte incomplet');
			const character = ALPHABET.indexOf(this.#text[this.#position++]);
			this.#buffer = this.#buffer << 6 | character;
			this.#bits += 6;
			this.#count(character);
		}
		this.#bits -= size;
		const value = this.#buffer >> this.#bits;
		this.#buffer &= (1 << this.#bits) - 1;
		return value;
	}
	#count(character) { this.#checksum = ((this.#checksum ^ character) & 0xFFFFFF) * character; }
	#signature() { return [0, 6, 12, 18].map(shift => ALPHABET[this.#checksum >> shift & 0x3F]).join(''); }

	finish() {
		if (this.#bits > 0) this.write(0, 6 - this.#bits);
		return this.#text + this.#signature();
	}
	checkSignature() {
		if (this.#text.slice(this.#position) !== this.#signature()) throw new InvalidRoomError('Somme de contrôle fausse');
	}

	#addField(name) {
		this.#fields.push(name);
		if (this.#fields.length >= this.#nextGrowth) {
			this.#fieldBits++;
			this.#nextGrowth *= 2;
		}
	}
	writeObject(object) {
		this.write(0b101, 3);
		for (const [name, value] of Object.entries(object)) {
			const field = this.#fields.indexOf(name);
			if (field >= 0) {
				this.write(0, 1);
				this.write(field, this.#fieldBits);
			} else {
				this.write(0b10, 2);
				this.#writeText(name);
				this.#addField(name);
			}
			if (typeof value === 'number') {
				this.write(0, 2);
				this.#writeInteger(value);
			} else if (value === null) this.write(0b1111, 4);
			else {
				this.write(0b1110, 4);
				this.#writeText(value);
			}
		}
		this.write(0b11, 2);
	}
	readObject() {
		if (this.read(3) !== 0b101) throw new InvalidRoomError('Objet attendu');
		const object = {};
		for (;;) {
			let name;
			if (this.read(1) === 0) {
				name = this.#fields[this.read(this.#fieldBits)];
				if (name === undefined) throw new InvalidRoomError('Champ inconnu');
			} else if (this.read(1) === 1) return object;
			else {
				name = this.#readText();
				this.#addField(name);
			}
			object[name] = this.#readValue();
		}
	}
	#readValue() {
		if (this.read(1) === 0) {
			if (this.read(1) === 0) return this.#readInteger();
		} else {
			const type = this.read(3);
			if (type === 0b110) return this.#readText();
			if (type === 0b111) return null;
		}
		throw new InvalidRoomError('Type refusé');
	}

	#writeInteger(value) {
		if (value < 0) {
			this.write(0b111, 3);
			this.#writeInteger(-value);
		} else if (value < 64) {
			const size = value < 4 ? 0 : value < 16 ? 1 : 2;
			this.write(size, 2);
			this.write(value, 2 * (size + 1));
		} else if (value < 65_536) {
			this.write(0b1100, 4);
			this.write(value, 16);
		} else {
			this.write(0b1101, 4);
			this.write(value & 0xFFFF, 16);
			this.write(value >>> 16, 16);
		}
	}
	#readInteger() {
		const size = this.read(2);
		if (size < 3) return this.read(2 * (size + 1));
		if (this.read(1) === 1) return -this.#readInteger();
		const isLong = this.read(1) === 1;
		const value = this.read(16);
		return isLong ? value + this.read(16) * 65_536 : value;
	}
	/** Le fichier ne connaît que les caractères d'Europe de l'Ouest. */
	#writeText(text) {
		const characters = [...text].map(character => character.codePointAt(0) < 256 ? character : '?');
		this.#writeInteger(characters.length);
		if (isPlain(characters.join(''))) {
			this.write(0, 1);
			for (const character of characters) this.write(ALPHABET.indexOf(character), 6);
			return;
		}
		const isAscii = characters.every(character => character.charCodeAt(0) < 128);
		this.write(isAscii ? 0b10 : 0b11, 2);
		for (const character of characters) this.write(character.charCodeAt(0), isAscii ? 7 : 8);
	}
	#readText() {
		const length = this.#readInteger();
		if (length < 0 || length > MAX_LENGTH) throw new InvalidRoomError('Texte non valide');
		const size = this.read(1) === 0 ? 6 : this.read(1) === 0 ? 7 : 8;
		let text = '';
		while (text.length < length) text += size === 6 ? ALPHABET[this.read(6)] : String.fromCharCode(this.read(size));
		return text;
	}
}

export function encodeRoom(objects) {
	const codec = new Codec();
	codec.write(0b100, 3);
	for (const object of objects) {
		codec.write(0, 1);
		codec.writeObject(object);
	}
	codec.write(0b11, 2);
	return codec.finish();
}
export function decodeRoom(text) {
	if (text.length > MAX_LENGTH || !isPlain(text)) throw new InvalidRoomError("Ce texte n'est pas codé");
	const codec = new Codec(text);
	if (codec.read(3) !== 0b100) throw new InvalidRoomError('Liste attendue');
	const objects = [];
	while (codec.read(1) === 0) objects.push(codec.readObject());
	if (codec.read(1) !== 1) throw new InvalidRoomError('Liste non valide');
	codec.checkSignature();
	return objects;
}

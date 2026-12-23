/** Page où deux joueurs partagent le même écran : un client par joueur, côte à côte. */
import { toggleFullScreen } from '../duel/full-screen.js';
import { Bridge } from './bridge.js';
import { createClient } from './client/index.js';
import { sanitize } from './sanitize.js';

const SOUND_INTERVAL_MS = 200;
const byId = id => document.getElementById(id);

class LocalPage {
	#clients;
	#sound;
	#lastSoundAt = 0;

	constructor(config) {
		this.#sound = config.sound;
		this.names = Math.random() < 0.5 ? config.players : [...config.players].reverse();

		byId('player_1').textContent = this.names[0];
		byId('player_2').textContent = this.names[1];
		byId('toggleSize').onclick = () => byId('game').classList.toggle('large');
		byId('fullScreen').onclick = () => toggleFullScreen();
		byId('restart').onclick = () => window.location.reload();
		byId('toggleSound').onclick = () => {
			this.#sound = !this.#sound;
			this.#showSoundState();
		};
		this.#showSoundState();

		const { id, file, options } = config;
		const bridge = new Bridge(this);
		const settings = { bridge, game: id, file, options, names: this.names };
		this.#clients = [1, 2].map(player => createClient({ ...settings, player }));
		byId('game').replaceChildren(...this.#clients);
	}

	client(player) {
		return this.#clients[player - 1];
	}

	start() {
		this.#playSound('_PartyStarted');
	}

	/** 0 une fois la partie finie. */
	showTurn(player) {
		byId('player_1').classList.toggle('turn', player === 1);
		byId('player_2').classList.toggle('turn', player === 2);
		if (player !== 0) {
			this.#playSound('_MyTurn');
		}
	}

	showColors(colors) {
		colors.forEach((color, i) => {
			if (color !== undefined) {
				byId(`player_${i + 1}`).style.color = `#${color.toString(16).padStart(6, '0')}`;
			}
		});
	}

	showInfos(html) {
		byId('infos').replaceChildren(sanitize(html));
	}

	addMessage(html) {
		const line = document.createElement('p');
		line.append(sanitize(html));
		byId('messages').append(line);
	}

	/** Les clients montrent eux-mêmes le résultat. */
	win() {}
	over() {}

	#showSoundState() {
		byId('toggleSound').textContent = this.#sound ? 'Couper le son' : 'Activer le son';
	}

	#playSound(name) {
		if (!this.#sound || Date.now() - this.#lastSoundAt < SOUND_INTERVAL_MS) {
			return;
		}
		this.#lastSoundAt = Date.now();
		new Audio(new URL(`../sound/${name}.mp3`, import.meta.url)).play().catch(() => {});
	}
}

new LocalPage(JSON.parse(byId('config').textContent));

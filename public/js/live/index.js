/** Lance la connexion en direct. À charger avant js/boot.js, dont les premières pages peuvent en avoir besoin. */
import { Chat } from './chat.js';
import { connect, createClient } from './connection.js';
import { News } from './news.js';
import { createPage } from './page.js';
import { RoomFile } from './room-file.js';
import { server } from './server.js';

const MACROS = ['chat', 'defy', 'game', 'global'];

const { js } = window;
window.fetchedCtpl = { __total: 0 };
const client = createClient(js);
js.App.c = client;

const page = createPage(js);
const file = new RoomFile({ haxe: window.haxe, types: window, find: () => document.getElementById('rooms') });
const chat = new Chat({ client, page, file, server, me: Number(document.body.dataset.player) });
const news = new News({ client, page, chat, server });
connect(client, { chat, news, page });
file.install({
	onReady: room => chat.draw(room),
	onMove: (room, seat) => chat.move(room, seat),
	onLoad: url => js.XmlHttp.get(url),
});

if (document.body.dataset.player) {
	chat.block(document.body.dataset.blocked.split(';').map(Number));
	loadMacros().then(() => {
		client.connecting();
		new Worker('js/ticker.js').onmessage = () => news.tick();
		news.ask();
	});
}

/** Le client d'origine bloque la page pendant qu'il charge ses macros, sauf celles qu'il trouve dans cet objet. */
async function loadMacros() {
	await Promise.all(
		MACROS.map(async name => {
			const response = await fetch(`ctpl/${name}.mtt`).catch(() => null);
			if (response?.ok) {
				window.fetchedCtpl[`ctpl/${name}.mtt`] = await response.text();
				window.fetchedCtpl.__total++;
			}
		}),
	);
}

/** <current-message number="12"> : dit au client d'origine quel message privé est à l'écran. */
class CurrentMessage extends HTMLElement {
	connectedCallback() {
		js.App.currentPvmsg = this.hasAttribute('number') ? Number(this.getAttribute('number')) : null;
	}
}

customElements.define('current-message', CurrentMessage);

/**
 * Une seule fenêtre du site à la fois par navigateur, comme à l'époque : la dernière ouverte garde la main, et les autres
 * montrent l'avertissement d'origine. Une fenêtre où une partie se joue n'est jamais coupée.
 */
const OPENED = 'opened';

export class Windows {
	#channel;
	#client;
	#page;
	#news;

	/** @param {{channel: BroadcastChannel}} settings */
	constructor({ channel, client, page, news }) {
		this.#channel = channel;
		this.#client = client;
		this.#page = page;
		this.#news = news;
		channel.onmessage = ({ data }) => {
			if (data === OPENED && !page.isPlaying()) {
				this.#giveWay();
			}
		};
	}

	/** Les autres fenêtres lui laissent la place. */
	takeOver() {
		this.#channel.postMessage(OPENED);
		return this.#news.setPaused(false);
	}

	#giveWay() {
		this.#page.stopSearch();
		this.#news.setPaused(true);
		this.#client.connected(false);
		this.#page.showWindowWarning(this.#client.applyTpl('global@multipleLoginWarning', null));
	}
}

/**
 * Recharge la page après une mise à jour du site : sinon, une page restée ouverte garde les anciens scripts. Attend que
 * le joueur ne fasse rien et n'ait rien à perdre.
 */

/** Une page que personne ne regarde n'attend pas. */
const QUIET_MS = 20_000;
const SIGNS = ['pointerdown', 'pointermove', 'keydown', 'wheel'];
const STORED = 'refreshedFor';

export class Refresh {
	#document;
	#storage;
	#reload;
	#usedAt = Date.now();

	/**
	 * @param {object} settings
	 * @param {Storage} settings.storage dure autant que l'onglet
	 * @param {function(): void} settings.reload
	 */
	constructor({ document, storage, reload }) {
		this.#document = document;
		this.#storage = storage;
		this.#reload = reload;
		SIGNS.forEach(type =>
			document.addEventListener(
				type,
				() => {
					this.#usedAt = Date.now();
				},
				{ capture: true, passive: true },
			),
		);
	}

	/** @param {?string} version null quand le site ne le sait pas */
	update(version) {
		const isOld = version !== null && version !== this.#document.body.dataset.version;
		if (isOld && !this.#isUsed() && !this.#hasSomethingToLose() && this.#isFirstTime(version)) {
			this.#reload();
		}
	}

	#isUsed() {
		return !this.#document.hidden && Date.now() - this.#usedAt < QUIET_MS;
	}

	/** Une partie, des meubles pas enregistrés, un message pas envoyé… */
	#hasSomethingToLose() {
		return (
			this.#document.querySelector('duel-table')?.isUsed === true ||
			this.#document.querySelector('duel-recording, [data-unsaved]') !== null ||
			[...this.#document.querySelectorAll('input, textarea')].some(field => field.value !== field.defaultValue)
		);
	}

	/** Si le navigateur redonne l'ancienne page, recommencer sans fin n'aiderait pas. */
	#isFirstTime(version) {
		try {
			if (this.#storage.getItem(STORED) === version) {
				return false;
			}
			this.#storage.setItem(STORED, version);
			return true;
		} catch {
			// Le navigateur ne garde rien.
			return false;
		}
	}
}

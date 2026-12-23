/** Plus de pixels ne feraient que ralentir le dessin. */
const MAX_DENSITY = 2;
/** Pour une scène bien plus grande que d'habitude (js/duel/full-screen.js). */
const MAX_LARGE_DENSITY = 4;
const LARGE = 2;
/** Agrandissement possible par le navigateur sans différence visible. */
const SPARE = 1.2;
/** Un grand dessin perd des pixels quand il prend le plus souvent plus de millisecondes que cela. */
const DRAWING_MS = 8;
const WATCHED_IMAGES = 60;
const LEFT = 0;
/** Bouton gauche, parmi ceux qui sont enfoncés. */
const LEFT_DOWN = 1;
const SHIFT = 16;
const CONTROL = 17;
/** Espace et touches de déplacement : elles ne doivent pas faire défiler la page pendant une partie. */
const SCROLLING = new Set([32, 33, 34, 35, 36, 37, 38, 39, 40]);
const TWENTIETHS = 20;

/**
 * Toujours un nombre entier de pixels par pixel de la scène : à une autre échelle, les images d'origine auraient des
 * pixels de tailles différentes, et de fines lignes se verraient entre celles qui se touchent.
 *
 * @param {number} scale pixels de l'écran par pixel de la scène
 */
export function chooseDensity(scale, most = MAX_DENSITY) {
	return Math.max(1, Math.min(most, Math.ceil(scale / SPARE)));
}

/**
 * Montre une scène dans la page, et lui donne le temps, la souris et le clavier. Hors de vue, le temps passe encore,
 * car d'autres peuvent attendre une partie, mais rien n'est dessiné.
 */
export class Screen {
	#stage;
	#canvas;
	#frame = 0;
	#last = null;
	#isSeen = true;
	#sight = new IntersectionObserver(entries => {
		this.#isSeen = entries.at(-1).isIntersecting;
	});
	/** La demander au canvas à chaque image obligerait le navigateur à replacer toute la page. */
	#width;
	#size = new ResizeObserver(entries => {
		this.#width = entries.at(-1).contentRect.width || this.#stage.width;
	});
	/** Ce que cet ordinateur dessine sans effort, pour une grande scène. */
	#most = MAX_LARGE_DENSITY;
	#watched = { images: 0, slow: 0 };
	#menu = null;
	#isPressed = false;
	#listeners = new AbortController();

	constructor(stage, element) {
		this.#stage = stage;
		this.#width = stage.width;
		this.#canvas = document.createElement('canvas');
		this.#canvas.tabIndex = -1;
		Object.assign(this.#canvas.style, { width: '100%', height: '100%' });
		element.replaceChildren(this.#canvas);
		this.#listen();
		this.#sight.observe(this.#canvas);
		this.#size.observe(this.#canvas);
		this.#frame = requestAnimationFrame(time => this.#update(time));
	}

	close() {
		cancelAnimationFrame(this.#frame);
		this.#listeners.abort();
		this.#sight.disconnect();
		this.#size.disconnect();
		this.#closeMenu();
		this.#canvas.remove();
	}

	#update(time) {
		// La prochaine image est demandée d'abord : une erreur dans celle-ci ne doit pas tout arrêter.
		this.#frame = requestAnimationFrame(next => this.#update(next));
		const elapsed = time - (this.#last ?? time);
		this.#last = time;
		this.#stage.advance(elapsed);
		if (this.#isSeen) {
			this.#draw();
		}
	}

	#draw() {
		const start = performance.now();
		const enlargement = this.#width / this.#stage.width;
		const density = chooseDensity(window.devicePixelRatio * enlargement, enlargement > LARGE ? this.#most : MAX_DENSITY);
		const [width, height] = [this.#stage.width, this.#stage.height].map(length => Math.round(length * density));
		if (this.#canvas.width !== width || this.#canvas.height !== height) {
			Object.assign(this.#canvas, { width, height });
		}
		this.#stage.render(this.#canvas, [density, 0, 0]);
		if (density > MAX_DENSITY) {
			this.#watch(density, performance.now() - start);
		}
		const { cursor } = this.#stage.pointer;
		if (this.#canvas.style.cursor !== cursor) {
			this.#canvas.style.cursor = cursor;
		}
	}

	/**
	 * Certains jeux redessinent tout à chaque image : une image plus nette ne vaut pas un jeu lent ni un ordinateur
	 * bruyant.
	 */
	#watch(density, ms) {
		this.#watched.images++;
		// Une seule image longue ne compte pas : la première l'est souvent.
		this.#watched.slow += ms > DRAWING_MS ? 1 : 0;
		if (this.#watched.images === WATCHED_IMAGES) {
			if (this.#watched.slow > WATCHED_IMAGES / 2) {
				this.#most = density - 1;
			}
			this.#watched = { images: 0, slow: 0 };
		}
	}

	#listen() {
		const { pointer, keyboard } = this.#stage;
		const { signal } = this.#listeners;
		const on = (target, type, listener) => target.addEventListener(type, listener, { signal });
		const tell = action => this.#stage.interrupt(action);
		const move = event => {
			const box = this.#canvas.getBoundingClientRect();
			const { width, height } = this.#stage;
			pointer.move(
				((event.clientX - box.left) / box.width) * width * TWENTIETHS,
				((event.clientY - box.top) / box.height) * height * TWENTIETHS,
			);
		};
		const release = () => {
			if (this.#isPressed) {
				this.#isPressed = false;
				tell(() => pointer.release());
			}
		};
		on(this.#canvas, 'pointermove', event => {
			// Le navigateur ne dit pas que le bouton est relâché quand un autre est enfoncé, ou quand une autre fenêtre l'a
			// eu.
			if ((event.buttons & LEFT_DOWN) === 0) {
				release();
			}
			tell(() => move(event));
		});
		on(this.#canvas, 'lostpointercapture', release);
		on(this.#canvas, 'pointerleave', () => tell(() => pointer.leave()));
		on(this.#canvas, 'pointerdown', event => {
			if (event.button !== LEFT) {
				return;
			}
			this.#closeMenu();
			release();
			// La fin du clic compte même hors du canvas.
			this.#canvas.setPointerCapture(event.pointerId);
			this.#canvas.focus({ preventScroll: true });
			tell(() => {
				keyboard.hold(SHIFT, event.shiftKey);
				keyboard.hold(CONTROL, event.ctrlKey);
				move(event);
			});
			this.#isPressed = true;
			tell(() => pointer.press());
			event.preventDefault();
		});
		on(this.#canvas, 'pointerup', event => {
			if (event.button === LEFT) {
				release();
				if (event.pointerType !== 'mouse') {
					tell(() => pointer.leave());
				}
			}
		});
		on(this.#canvas, 'pointercancel', () => {
			tell(() => pointer.leave());
			release();
		});
		on(this.#canvas, 'contextmenu', event => {
			event.preventDefault();
			this.#openMenu(event);
		});
		on(this.#canvas, 'keydown', event => {
			tell(() => keyboard.press(event.keyCode));
			if (SCROLLING.has(event.keyCode)) {
				event.preventDefault();
			}
		});
		on(this.#canvas, 'keyup', event => tell(() => keyboard.release(event.keyCode)));
		on(this.#canvas, 'blur', () => tell(() => keyboard.releaseAll()));
	}

	#openMenu({ pageX, pageY }) {
		this.#closeMenu();
		const items = this.#stage.menu;
		if (items.length === 0) {
			return;
		}
		const menu = document.createElement('div');
		menu.className = 'stageMenu';
		menu.style.left = `${pageX}px`;
		menu.style.top = `${pageY}px`;
		menu.append(
			...items.map(({ caption, choose }) => {
				const button = document.createElement('button');
				button.type = 'button';
				button.textContent = caption;
				button.addEventListener('click', () => {
					this.#closeMenu();
					choose();
				});
				return button;
			}),
		);
		document.body.append(menu);
		menu.firstElementChild.focus();
		menu.addEventListener('keydown', event => event.key === 'Escape' && this.#closeMenu());
		menu.addEventListener('focusout', event => !menu.contains(event.relatedTarget) && this.#closeMenu());
		this.#menu = menu;
	}

	#closeMenu() {
		const menu = this.#menu;
		this.#menu = null;
		menu?.remove();
	}
}

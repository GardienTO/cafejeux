/**
 * Choisit plusieurs meubles avec un rectangle, comme des icônes sur un bureau, et les déplace ensemble : l'éditeur
 * d'origine n'en connaît qu'un à la fois. public/animations/rooms/code.js s'en sert. Les noms de son programme
 * sont illisibles : ceux qui comptent sont ici.
 */
const EDITOR = {
	room: '}hB=',
	view: '3,4D',
	layers: '32',
	screen: '-iB=',
	isRemoving: '(([)o',
	isShiftDown: '2IVND',
	/** Le meuble sous la souris, et celui qui la suit. */
	hovered: '=,cqz',
	held: ']d49',
	/** Cherche le meuble sous la souris. */
	look: ')j)Yf',
	stopLight: '{L 35',
	say: '}ZF-m',
};
const ROOM = { pieces: ' Glb3', isMovable: '558 [', isBlocked: '*5MsC(' };
/** Un meuble prend les cases de `firstX`, `firstY` à `x`, `y`. */
const PIECE = { x: '90', y: ';0', firstX: ']7,', firstY: ');,', isTurned: '4[Yin', clip: '}J', place: '(As7K' };
const VIEW = { arrange: ';NIYA' };
const LAYERS = { add: '18wU*' };
const GRID = { toX: '7FPv9', toY: '=YJZ;', toLeft: '} 5v9', toTop: '*B-Z;', interface: ';i1=H' };
const FLASH = { filters: '3[4k{', display: '}ZF-m' };

/** De la place d'une case à son milieu, en pixels. */
const MIDDLE = { left: 18, top: 9 };
/** Le rectangle choisit un meuble dès qu'il arrive aussi près du milieu d'une de ses cases. */
const REACH = { left: 12, top: 6 };
/** En dessous, en pixels, le joueur a seulement cliqué. */
const SMALLEST = 3;
/** Le bar est avant la première colonne. */
const FIRST_COLUMN = 9;
const SCREEN = { width: 420, height: 350 };

const CONTROL = 17;
const ESCAPE = 27;
/** Café, pour le rectangle : l'intérieur, puis les lignes. */
const COFFEE = { inside: 0xff8a4413, line: 0xff5a2a0e };
/** Lait, pour ce qui est choisi : l'orange ressemblerait au rouge de ce qui n'a pas de place. */
const MILK = 0xfff3dc;
const RED = 0xff0000;

export class FurnitureSelection {
	#editor;
	#grid;
	#flash;
	#create;
	#chosen = new Set();
	/** Pendant le tracé : premier coin, clips, et meubles déjà choisis. */
	#rectangle = null;
	/** Pendant le déplacement : d'où viennent les meubles, et les cases des autres. */
	#move = null;
	/** Dernier meuble pris, et distance en pixels entre sa dernière case et la souris. */
	#grip = null;
	#blocked = new Set();
	#glows = new Map();

	/**
	 * @param {object} settings
	 * @param {object} settings.grid change les places en cases
	 * @param {function(Function, ...any): object} settings.create voir js/stage/language.js
	 */
	constructor({ editor, grid, flash, create }) {
		this.#editor = editor;
		this.#grid = grid;
		this.#flash = flash;
		this.#create = create;
	}

	/** @return {boolean} false quand l'éditeur doit faire comme d'habitude */
	press() {
		if (this.#rectangle !== null) {
			this.release();
		}
		if (this.#move !== null) {
			this.#drop();
			return true;
		}
		const { isRemoving, isShiftDown, held } = EDITOR;
		if (this.#editor[isRemoving] || this.#editor[isShiftDown] || (this.#editor[held] ?? null) !== null) {
			this.clear();
			return false;
		}
		// Un doigt ne passe pas sur un meuble avant de le toucher.
		this.#look();
		const piece = this.#editor[EDITOR.hovered] ?? null;
		const isAdding = this.#flash.Key.isDown(CONTROL);
		if (piece === null) {
			this.#startRectangle(isAdding ? [...this.#chosen] : []);
			return true;
		}
		if (isAdding) {
			const others = [...this.#chosen].filter(one => one !== piece);
			this.#choose(this.#chosen.has(piece) ? others : [...others, piece]);
			this.#explain();
			return true;
		}
		// L'éditeur sait aussi tourner un meuble seul.
		if (this.#chosen.size > 1 && this.#chosen.has(piece)) {
			this.#take();
			return true;
		}
		this.#choose([]);
		this.#grip = this.#hold(piece);
		return false;
	}

	/**
	 * Déplace le meuble tenu par l'éditeur. À l'origine, sa dernière case sautait sous la souris, et sa lumière
	 * s'éteignait dès le clic.
	 */
	carry(piece) {
		const { x, y } = this.#cellOf(this.#grip?.piece === piece ? this.#grip : null);
		piece[PIECE.place](x, y);
		this.#lightOne(piece, this.#editor[EDITOR.room][ROOM.isBlocked](piece));
	}

	/** Les meubles suivent le bouton enfoncé, ou attendent un second clic s'ils n'ont pas bougé. */
	release() {
		if (this.#rectangle !== null) {
			this.#rectangle.clip.removeMovieClip();
			this.#rectangle = null;
			this.#explain();
		} else if (this.#move !== null && (this.#move.columns !== 0 || this.#move.rows !== 0)) {
			this.#drop();
		}
	}

	type(key) {
		if (key === ESCAPE) {
			this.#move === null ? this.clear() : this.#giveUp();
		}
	}

	tick() {
		if (this.#rectangle !== null) {
			this.#stretch();
		} else if (this.#move !== null) {
			this.#follow();
		} else {
			this.#look();
		}
	}

	/** Remet tout en place avant que l'éditeur fasse autre chose. */
	clear() {
		this.#giveUp();
		this.#rectangle?.clip.removeMovieClip();
		this.#rectangle = null;
		this.#choose([]);
	}

	/** La lumière et le nom du meuble sous la souris remplacent ce que montre cette classe. */
	#look() {
		const before = this.#editor[EDITOR.hovered];
		this.#editor[EDITOR.look]();
		const piece = this.#editor[EDITOR.hovered];
		if (piece !== before) {
			this.#light(this.#chosen);
			if (this.#chosen.has(piece)) {
				this.#explain();
			}
		}
	}

	get #pieces() {
		return this.#editor[EDITOR.room][ROOM.pieces];
	}

	get #mouse() {
		const { _xmouse: left, _ymouse: top } = this.#editor[EDITOR.screen];
		return { left, top };
	}

	#hold(piece) {
		const mouse = this.#mouse;
		const { left, top } = this.#middleOf(piece[PIECE.x], piece[PIECE.y]);
		return { piece, left: left - mouse.left, top: top - mouse.top, isTurned: Boolean(piece[PIECE.isTurned]) };
	}

	/** Case où la souris emmène la dernière case d'un meuble, ou case sous la souris. */
	#cellOf(grip) {
		let { left, top } = this.#mouse;
		if (grip !== null) {
			// Un meuble tourne autour de l'endroit tenu par le joueur : ses deux côtés s'échangent, comme dans un miroir.
			left += Boolean(grip.piece[PIECE.isTurned]) === grip.isTurned ? grip.left : -grip.left;
			top += grip.top;
		}
		return { x: this.#grid[GRID.toX](left, top), y: this.#grid[GRID.toY](left, top) };
	}

	#middleOf(x, y) {
		return { left: this.#grid[GRID.toLeft](x, y) + MIDDLE.left, top: this.#grid[GRID.toTop](x, y) + MIDDLE.top };
	}

	#choose(pieces) {
		const old = this.#chosen;
		this.#chosen = new Set(pieces);
		old.forEach(piece => {
			if (!this.#chosen.has(piece)) {
				piece[PIECE.clip].filters = [];
			}
		});
		this.#light([...this.#chosen].filter(piece => !old.has(piece)));
	}

	/** La lumière ne clignote pas : les filtres de nombreux meubles seraient recalculés à chaque image. */
	#light(pieces) {
		pieces.forEach(piece => this.#lightOne(piece, this.#blocked.has(piece)));
	}

	#lightOne(piece, isBlocked) {
		piece[PIECE.clip].filters = [this.#glow(isBlocked ? RED : MILK)];
	}

	#glow(color) {
		if (!this.#glows.has(color)) {
			const glow = this.#create(this.#flash[FLASH.filters].GlowFilter);
			this.#glows.set(color, Object.assign(glow, { blurX: 4, blurY: 4, strength: 4, color }));
		}
		return this.#glows.get(color);
	}

	#explain() {
		if (this.#chosen.size > 1) {
			this.#editor[EDITOR.say](`${this.#chosen.size} meubles choisis : cliquez dessus pour les déplacer`);
		}
	}

	#startRectangle(kept) {
		this.#choose(kept);
		const clip = this.#editor[EDITOR.layers][LAYERS.add](this.#grid[GRID.interface]);
		const { BitmapData } = this.#flash[FLASH.display];
		const [color, line] = [COFFEE.inside, COFFEE.line].map(one => this.#create(BitmapData, 1, 1, true, one));
		const [inside, top, bottom, left, right] = [color, line, line, line, line].map((dot, depth) => {
			const part = clip.createEmptyMovieClip(`part${depth}`, depth);
			part.attachBitmap(dot, 0);
			return part;
		});
		inside._alpha = 30;
		this.#rectangle = { clip, inside, top, bottom, left, right, corner: this.#mouse, kept, mouse: null };
		this.#stretch();
	}

	#stretch() {
		const { corner, mouse, kept, inside, top, bottom, left, right } = this.#rectangle;
		const now = this.#mouse;
		if (now.left === mouse?.left && now.top === mouse.top) {
			return;
		}
		this.#rectangle.mouse = now;
		const [x, endX] = [corner.left, now.left].sort((a, b) => a - b);
		const [y, endY] = [corner.top, now.top].sort((a, b) => a - b);
		const [width, height] = [endX - x, endY - y];
		const draw = (part, ...[_x, _y, wide, high]) => {
			Object.assign(part, { _x, _y, _xscale: wide * 100, _yscale: high * 100 });
		};
		draw(inside, x, y, width, height);
		draw(top, x, y, width, 1);
		draw(bottom, x, endY, width, 1);
		draw(left, x, y, 1, height);
		draw(right, endX, y, 1, height);

		const isTouched = ({ left: cellLeft, top: cellTop }) =>
			cellLeft >= x - REACH.left &&
			cellLeft <= endX + REACH.left &&
			cellTop >= y - REACH.top &&
			cellTop <= endY + REACH.top;
		const found =
			width < SMALLEST && height < SMALLEST
				? []
				: this.#pieces.filter(
						piece =>
							cellsOf(piece).some(cell => isTouched(this.#middleOf(cell.x, cell.y))) &&
							this.#editor[EDITOR.room][ROOM.isMovable](piece),
					);
		this.#choose([...kept, ...found]);
	}

	#take() {
		const held = this.#editor[EDITOR.hovered];
		const others = this.#pieces.filter(piece => !this.#chosen.has(piece));
		this.#move = {
			grip: this.#hold(held),
			x: held[PIECE.x],
			y: held[PIECE.y],
			columns: 0,
			rows: 0,
			starts: [...this.#chosen].map(piece => ({ piece, x: piece[PIECE.x], y: piece[PIECE.y] })),
			taken: new Set(others.flatMap(cellsOf).map(numberOf)),
		};
		this.#editor[EDITOR.stopLight](held[PIECE.clip]);
		this.#editor[EDITOR.hovered] = null;
		this.#light(this.#chosen);
	}

	#follow() {
		const { x, y } = this.#cellOf(this.#move.grip);
		this.#moveBy(x - this.#move.x, y - this.#move.y);
	}

	#moveBy(columns, rows) {
		const move = this.#move;
		if (columns === move.columns && rows === move.rows) {
			return;
		}
		Object.assign(move, { columns, rows });
		move.starts.forEach(({ piece, x, y }) => piece[PIECE.place](x + columns, y + rows));
		// D'où ils viennent, la place est toujours bonne.
		const isBack = columns === 0 && rows === 0;
		this.#blocked = new Set(isBack ? [] : [...this.#chosen].filter(piece => this.#isBlocked(piece)));
		// Seulement quand ils changent de case : ceci range toute la salle.
		this.#editor[EDITOR.view][VIEW.arrange]();
		this.#light(this.#chosen);
	}

	/** Rien ne doit sortir de l'écran : le joueur ne pourrait pas le reprendre. */
	#isBlocked(piece) {
		const { left, top } = this.#middleOf(
			(piece[PIECE.firstX] + piece[PIECE.x]) / 2,
			(piece[PIECE.firstY] + piece[PIECE.y]) / 2,
		);
		return (
			piece[PIECE.firstX] < FIRST_COLUMN ||
			piece[PIECE.firstY] < 0 ||
			left < 0 ||
			left > SCREEN.width ||
			top < 0 ||
			top > SCREEN.height ||
			cellsOf(piece).some(cell => this.#move.taken.has(numberOf(cell)))
		);
	}

	#drop() {
		if (this.#blocked.size > 0) {
			this.#editor[EDITOR.say]('Pas de place pour les meubles rouges (Échap : annuler)');
		} else {
			this.#move = null;
		}
	}

	#giveUp() {
		if (this.#move !== null) {
			this.#moveBy(0, 0);
			this.#move = null;
		}
	}
}

const numberOf = ({ x, y }) => x * 1000 + y;

function cellsOf(piece) {
	const cells = [];
	for (let x = piece[PIECE.firstX]; x <= piece[PIECE.x]; x++) {
		for (let y = piece[PIECE.firstY]; y <= piece[PIECE.y]; y++) {
			cells.push({ x, y });
		}
	}
	return cells;
}

import { expanz as art } from './art.js';
import { createLayer, drawLayer, glow, paint, place, recolor } from './drawing.js';
import { below } from './random.js';

const COLUMNS = 12;
const ROWS = 10;
const CELL = 20;
/** Les cases de art.js font 30 pixels de large. */
const CELL_SIZE = CELL / 30;
const VECTORS = [
	[1, 0],
	[0, 1],
	[-1, 0],
	[0, -1],
];
const WHITE = [255, 255, 255];

const COLORS = [
	[255, 136, 136],
	[136, 255, 136],
	[136, 136, 255],
	[255, 255, 136],
	[136, 255, 255],
];
const NEUTRAL_LIGHT = 255;
const PLAYER_LIGHT = 200;

/** [colonne, ligne] */
const START = [
	[
		[4, 4],
		[3, 4],
		[3, 5],
	],
	[
		[7, 4],
		[7, 3],
		[6, 4],
		[6, 5],
	],
];

const SHOW_AT = 6;
const PLAY_AT = 8;
const LAST_TURN = 12;

const tint = (drawing, color, light) => {
	return recolor(drawing, levels => levels.map((level, i) => level + COLORS[color][i] - light));
};
/** Par couleur, puis par côtés liés. Seules les cases sans joueur ont une icône, et elles n'ont pas de côté lié. */
const NEUTRAL_CELLS = COLORS.map((_, color) => tint([...art.cells[0], ...art.icons[color]], color, NEUTRAL_LIGHT));
const PLAYER_CELLS = COLORS.map((_, color) => art.cells.map(cell => tint(cell, color, PLAYER_LIGHT)));

export class Expanz {
	time = 0;
	turn = 0;
	current = 0;
	grid = Array.from({ length: COLUMNS }, () =>
		Array.from({ length: ROWS }, () => {
			const color = below(COLORS.length);
			return { color, owner: null, drawing: NEUTRAL_CELLS[color], gloss: art.gloss[0] };
		}),
	);
	players = START.map(cells => ({
		cells: [...cells],
		color: below(COLORS.length),
		layer: createLayer(),
		outline: [],
	}));
	twinkles = [];
	board = createLayer();

	constructor() {
		this.players.forEach(player => player.cells.forEach(([x, y]) => (this.grid[x][y].owner = player)));
		this.players.forEach(player => this.show(player));
	}

	get finished() {
		return this.turn >= LAST_TURN;
	}

	update() {
		this.time += 1;
		this.twinkles.forEach(twinkle => (twinkle.age += 1));
		this.twinkles = this.twinkles.filter(({ age }) => age < art.twinklePositions.length);
		if (this.time === SHOW_AT) {
			this.show(this.players[this.current]);
			this.current = 1 - this.current;
		}
		if (this.time === PLAY_AT) {
			for (let attempts = 0; attempts < 6 && !this.play(this.players[this.current]); attempts += 1);
			this.time = 0;
			this.turn += 1;
		}
	}

	/** Le joueur prend les cases voisines de cette couleur. Rend false s'il n'y en a pas. */
	play(player) {
		const used = this.players.map(({ color }) => color);
		const free = COLORS.map((_, color) => color).filter(color => !used.includes(color));
		player.color = free[below(free.length)];
		this.show(player);

		const taken = [];
		for (const [x, y] of player.cells) {
			for (const [dx, dy] of VECTORS) {
				const cell = this.grid[x + dx]?.[y + dy];
				if (cell && cell.owner === null && cell.color === player.color) {
					cell.owner = player;
					taken.push([x + dx, y + dy]);
				}
			}
		}
		player.cells.push(...taken);
		this.twinkles.push(...taken.map(([x, y]) => ({ x: (x + 0.5) * CELL, y: (y + 0.5) * CELL, age: 0 })));
		return taken.length > 0;
	}

	show(player) {
		for (const [x, y] of player.cells) {
			const cell = this.grid[x][y];
			// Un bit par côté lié : haut, droite, bas et gauche.
			const links = VECTORS.reduce((sum, [dx, dy], i) => {
				return this.grid[x + dx]?.[y + dy]?.owner === player ? sum + 2 ** ((i + 1) % 4) : sum;
			}, 0);
			cell.drawing = PLAYER_CELLS[player.color][links];
			cell.gloss = links % 2 === 0 ? art.gloss[links / 2] : [];
			this.drawCell(player.layer, x, y);
		}
		const inside = glow(player.layer, { blur: 8, strength: 2, color: WHITE, inside: true });
		player.outline = [glow(inside, { blur: 12, strength: 1.5, color: WHITE }), inside];

		this.grid.forEach((column, x) => column.forEach((_, y) => this.drawCell(this.board, x, y)));
	}

	drawCell(layer, x, y) {
		const { drawing, gloss } = this.grid[x][y];
		place(layer, { x: (x + 0.5) * CELL, y: (y + 0.5) * CELL, size: CELL_SIZE }, () => {
			paint(layer, drawing);
			paint(layer, gloss);
		});
	}

	draw(context) {
		paint(context, art.background);
		drawLayer(context, this.board);
		this.players.forEach(({ outline }) => outline.forEach(layer => drawLayer(context, layer)));
		for (const { x, y, age } of this.twinkles) {
			place(context, { x, y }, () => {
				context.clip(new Path2D(art.twinkleWindow));
				context.transform(...art.twinklePositions[age]);
				paint(context, art.twinkle);
			});
		}
	}
}

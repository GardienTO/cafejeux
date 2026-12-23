import { magmax as art } from './art.js';
import { clear, createLayer, drawImage, drawLayer, loadImage, paint, place, recolor } from './drawing.js';
import { Particle, updateAll } from './particle.js';
import { TURN, below, between } from './random.js';

const DURATION = 100;
const CELL = 32;
const BOARD_LEFT = 36;
const MISSILE_SPEED = 8;
const DROPS = 32;

const [RIGHT, DOWN, LEFT, UP] = [0, 1, 2, 3];
const VECTORS = [
	[1, 0],
	[0, 1],
	[-1, 0],
	[0, -1],
];

const [BLUE, PINK, ROCK] = [0, 1, 2];

/** [colonne, ligne, équipe, direction des yeux] */
const PIECES = [
	[0, 1, BLUE, DOWN],
	[1, 0, BLUE, DOWN],
	[2, 1, BLUE, RIGHT],
	[3, 5, PINK, UP],
	[4, 5, PINK, UP],
	[5, 5, PINK, UP],
	[5, 3, ROCK, UP],
	[1, 2, ROCK, UP],
	[3, 3, ROCK, UP],
	[2, 6, ROCK, UP],
];

/** Partie jouée par la scène jusqu'à la fin. Les nombres sont des rangs dans PIECES. */
const TURNS = [
	{ move: [2], to: DOWN },
	{ move: [0, 1, 2], to: RIGHT },
	{ move: [3, 4, 5], to: LEFT },
	{ move: [3], to: UP },
	{ shoot: 3, to: UP, target: 1 },
	{ move: [0, 2], to: RIGHT },
	{ move: [0, 2], to: DOWN },
	{ shoot: 2, to: DOWN, target: 5 },
	{ shoot: 0, to: DOWN, target: 3 },
	{ move: [4], to: LEFT },
	{ move: [4], to: UP },
	{ shoot: 4, to: UP, target: 0 },
	{ move: [4], to: LEFT },
	{ move: [4], to: LEFT },
	{ move: [4], to: UP },
];

const pink = ([red, green, blue]) => [
	0.3526 * red - 0.2352 * green + 0.8826 * blue,
	0.2526 * red + 0.9623 * green - 0.2149 * blue,
	-0.5903 * red + 1.0608 * green + 0.5294 * blue,
];
const blobIn = change => ({
	back: recolor(art.blobBack, change),
	pattern: recolor(art.blobPattern, change),
	front: recolor(art.blobFront, change),
	eye: recolor(art.eye, change),
});
const BLOBS = { [BLUE]: blobIn(levels => levels), [PINK]: blobIn(pink) };

const GROUND = loadImage('ground.png');
const ROCK_IMAGE = loadImage('rock.png');

export class Magmax {
	time = 0;
	turn = 0;
	pieces = PIECES.map(([column, row, team, side]) => ({
		x: BOARD_LEFT + (column + 0.5) * CELL,
		y: (row + 0.5) * CELL,
		team,
		side,
	}));
	moves = [];
	missiles = [];
	stains = [];
	drops = [];
	stainLayer = createLayer();
	visible = this.pieces;

	get finished() {
		return this.time >= DURATION;
	}

	update() {
		this.time += 1;
		if (this.moves.length + this.missiles.length === 0 && this.turn < TURNS.length) {
			this.startTurn(TURNS[this.turn]);
			this.turn += 1;
		}
		this.moves = this.moves.filter(move => this.updateMove(move));
		this.missiles = this.missiles.filter(missile => this.updateMissile(missile));
		this.stains = updateAll(this.stains);
		this.drops = updateAll(this.drops);
	}

	startTurn({ move, shoot, to, target }) {
		const [dx, dy] = VECTORS[to];
		if (move) {
			for (const piece of move.map(i => this.pieces[i])) {
				piece.side = to;
				this.moves.push({ piece, progress: 0, fromX: piece.x, fromY: piece.y, dx: dx * CELL, dy: dy * CELL });
			}
		} else {
			const { x, y } = this.pieces[shoot];
			this.missiles.push({ x: x + (dx * CELL) / 2, y: y + (dy * CELL) / 2, dx, dy, target: this.pieces[target] });
		}
		// Les pièces les plus proches cachent les autres.
		this.visible = [...this.visible].sort((a, b) => a.y - a.team - (b.y - b.team));
	}

	updateMove(move) {
		const { piece } = move;
		move.progress = Math.min(move.progress + 0.15, 1);
		piece.x = move.fromX + move.dx * move.progress;
		piece.y = move.fromY + move.dy * move.progress;
		this.stains.push(
			new Particle({
				x: piece.x + between(-4, 4),
				y: piece.y + between(-4, 4),
				size: (20 + below(30)) / 100,
				growth: 1.01,
				life: 10 + below(40),
			}),
		);
		return move.progress < 1;
	}

	updateMissile(missile) {
		missile.x += missile.dx * MISSILE_SPEED;
		missile.y += missile.dy * MISSILE_SPEED;
		const { target } = missile;
		if (Math.abs(missile.x - target.x) >= 5 || Math.abs(missile.y - target.y) >= 5) {
			return true;
		}
		this.explode(target);
		return false;
	}

	explode(piece) {
		for (let i = 0; i < DROPS; i += 1) {
			const angle = ((i + Math.random()) / DROPS) * TURN;
			const speed = between(0, 2);
			this.drops.push(
				new Particle({
					x: piece.x + Math.cos(angle) * (6 + 4 * speed),
					y: piece.y + Math.sin(angle) * (6 + 4 * speed),
					vx: Math.cos(angle) * speed,
					vy: Math.sin(angle) * speed,
					vz: between(-5, 0),
					gravity: between(0.1, 0.2),
					life: between(10, 40),
				}),
			);
		}
		this.visible = this.visible.filter(other => other !== piece);
	}

	draw(context) {
		paint(context, art.edge);
		// Le sol est deux fois la même image, la seconde à l'envers.
		drawImage(context, GROUND, 34, 0, 196, 100);
		place(context, { x: 0, y: 200 }, () => {
			context.scale(1, -1);
			drawImage(context, GROUND, 34, 0, 196, 100);
		});

		clear(this.stainLayer);
		for (const { x, y, size, presence } of this.stains) {
			place(this.stainLayer, { x, y, size, opacity: presence }, () => paint(this.stainLayer, art.stain));
		}
		place(context, { x: 0, y: 0, opacity: 0.3 }, () => drawLayer(context, this.stainLayer));

		this.missiles.forEach(missile => place(context, missile, () => paint(context, art.missile)));
		for (const piece of this.visible) {
			place(context, piece, () => (piece.team === ROCK ? this.drawRock(context) : this.drawBlob(context, piece)));
		}
		for (const { x, y, z, presence } of this.drops) {
			place(context, { x, y: y + z, size: presence }, () => paint(context, art.drop));
		}
	}

	drawRock(context) {
		paint(context, art.rockShadow);
		drawImage(context, ROCK_IMAGE, -27.15, -35, 52, 51);
	}

	drawBlob(context, { team, side }) {
		const blob = BLOBS[team];
		const drawEyes = () => {
			for (const matrix of art.eyes[side]) {
				context.save();
				context.transform(...matrix);
				paint(context, blob.eye);
				context.restore();
			}
		};

		if (side === UP) {
			drawEyes();
		}
		paint(context, blob.back);
		// Le motif monte dans le blob : 32 pixels en 29 images, puis il recommence.
		context.save();
		context.clip(new Path2D(art.blobWindow));
		context.translate(0, -18 - (32 * (this.time % 29)) / 29);
		paint(context, blob.pattern);
		context.translate(0, 32);
		paint(context, blob.pattern);
		context.restore();
		paint(context, blob.front);
		if (side !== UP) {
			drawEyes();
		}
	}
}

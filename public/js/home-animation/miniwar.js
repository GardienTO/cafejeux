import { miniwar as art } from './art.js';
import { SCALE, WIDTH, clear, createLayer, drawLayer, glow, paint, place } from './drawing.js';
import { Particle, updateAll } from './particle.js';
import { TURN, between } from './random.js';

const DURATION = 115;
const MAP_WIDTH = 1000;
const MAP_HEIGHT = 600;
const AIM_DISTANCE = 50;
const SHOT_SPEED = 10;
const CRATER_RADIUS = 50;
const BLAST_RADIUS = 60;
const BLAST_SPEED = 10;
const DIRT = 40;

/** Le premier cosmo tire sur les autres. */
const COSMOS = [
	{ x: 124, y: 62, mirror: 1 },
	{ x: 502, y: 178, mirror: -1, angle: -Math.PI / 6 },
	{ x: 587, y: 130, mirror: -1 },
	{ x: 658, y: 113, mirror: -1 },
];

export class Miniwar {
	time = 0;
	cosmos = COSMOS.map(values => new Particle({ ...values, headAngle: 0, weaponAngle: 0 }));
	shooter = this.cosmos[0];
	aim = 0;
	aimTarget = -0.6;
	shot = null;
	focus = this.shooter;
	view = { x: 0, y: 0 };
	dirt = [];
	blast = null;
	ground = createLayer(MAP_WIDTH, MAP_HEIGHT);
	layer = createLayer();

	constructor() {
		paint(this.ground, art.ground);
	}

	get finished() {
		return this.time >= DURATION;
	}

	update() {
		this.time += 1;
		if (this.blast) {
			this.blast.age += 1;
		}
		if (this.shot) {
			this.shot.angle = Math.atan2(this.shot.vy, this.shot.vx);
			if (this.isGround(this.shot)) {
				this.explode(this.shot);
			}
		} else if (!this.blast) {
			this.updateAim();
		}
		if (this.focus) {
			this.view.x += (WIDTH / 2 - this.focus.x - this.view.x) / 2;
			this.view.y += (WIDTH / 2 - this.focus.y - 10 - this.view.y) / 2;
		}
		this.cosmos.forEach(cosmo => cosmo.update());
		this.shot?.update();
		this.dirt = updateAll(this.dirt);
	}

	updateAim() {
		this.aim += (this.aimTarget - this.aim) * 0.1;
		this.shooter.headAngle = this.aim;
		this.shooter.weaponAngle += (this.aim - this.shooter.weaponAngle) * 0.15;
		if (this.time === 10) {
			this.aimTarget += 0.3;
		} else if (this.time === 35) {
			this.aimTarget -= 0.2;
		} else if (this.time === 50) {
			this.shoot();
		}
	}

	shoot() {
		this.shot = new Particle({
			x: this.shooter.x + 6,
			y: this.shooter.y - 6,
			vx: Math.cos(this.aim) * SHOT_SPEED,
			vy: Math.sin(this.aim) * SHOT_SPEED,
			weight: 0.25,
			angle: this.aim,
		});
		this.focus = this.shot;
	}

	isGround({ x, y }) {
		const [column, row] = [Math.trunc(x), Math.trunc(y)];
		if (column < 0 || row < 0 || column >= MAP_WIDTH || row >= MAP_HEIGHT) {
			return false;
		}
		return this.ground.getImageData(column * SCALE, row * SCALE, 1, 1).data[3] > 0;
	}

	explode({ x, y }) {
		this.ground.globalCompositeOperation = 'destination-out';
		this.ground.beginPath();
		this.ground.arc(x, y, CRATER_RADIUS, 0, TURN);
		this.ground.fill();
		this.ground.globalCompositeOperation = 'source-over';

		for (const cosmo of this.cosmos) {
			if (Math.hypot(cosmo.x - x, cosmo.y - y) < BLAST_RADIUS) {
				const angle = Math.atan2(cosmo.y - y, cosmo.x - x);
				cosmo.vx = Math.cos(angle) * BLAST_SPEED;
				cosmo.vy = Math.sin(angle) * BLAST_SPEED;
				cosmo.spin = Math.PI / 6;
			}
		}
		for (let i = 0; i < DIRT; i += 1) {
			const angle = between(0, TURN);
			const speed = between(0, 4);
			this.dirt.push(
				new Particle({
					x: x + Math.cos(angle) * speed * 10,
					y: y + Math.sin(angle) * speed * 10,
					vx: Math.cos(angle) * speed,
					vy: Math.sin(angle) * speed,
					weight: between(0.1, 0.2),
					friction: 0.98,
					size: between(0.1, 0.5),
					life: between(10, 40),
				}),
			);
		}
		this.blast = { x: x + this.view.x, y: y + this.view.y, age: 0 };
		this.shot = null;
		this.focus = null;
	}

	draw(context) {
		paint(context, art.sky);

		const { layer } = this;
		clear(layer);
		place(layer, this.view, () => this.drawMap(layer));
		drawLayer(context, glow(layer, { blur: 2, strength: 4, color: [0, 0, 0] }));
		drawLayer(context, layer);

		if (this.blast && this.blast.age < art.blast.length) {
			clear(layer);
			place(layer, { ...this.blast, size: 0.85 }, () => paint(layer, art.blast[this.blast.age]));
			drawLayer(context, glow(layer, { blur: 10, strength: 2, color: [255, 255, 255] }));
			drawLayer(context, layer);
		}
	}

	drawMap(layer) {
		drawLayer(layer, this.ground);
		this.cosmos.forEach(cosmo => place(layer, cosmo, () => this.drawCosmo(layer, cosmo)));
		if (this.shot) {
			place(layer, this.shot, () => paint(layer, art.shot));
		} else if (!this.blast) {
			const x = this.shooter.x + Math.cos(this.aim) * AIM_DISTANCE;
			const y = this.shooter.y + Math.sin(this.aim) * AIM_DISTANCE;
			place(layer, { x, y }, () => paint(layer, art.cross));
		}
		for (const { x, y, size, presence } of this.dirt) {
			place(layer, { x, y, size: size * presence }, () => paint(layer, art.dirt));
		}
	}

	drawCosmo(layer, { headAngle, weaponAngle }) {
		paint(layer, art.backFoot);
		place(layer, { x: 0, y: 0.5, angle: weaponAngle }, () => paint(layer, art.weapon));
		place(layer, { x: 0, y: 0, angle: headAngle }, () => paint(layer, art.head));
		paint(layer, art.frontFoot);
	}
}

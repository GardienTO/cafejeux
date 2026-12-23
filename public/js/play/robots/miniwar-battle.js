/**
 * Terrain et cosmos d'Anticorp's, avec la physique exacte du programme : le robot essaie ses coups ici avant de les
 * jouer. Les vitesses sont en pixels par image.
 */
import { OldRandom } from '../client/haxe.js';
import { X, Y } from './choices.js';

const COSMOS = '6UOsE(';
const IS_OWN = '(-1u';
const LIFE = '3=';
/** Un cosmo a les pieds sur un pixel libre : côté où est le sol, et angle opposé au sol. */
const GROUND = ';d3';
const ANGLE = '68';
const PICTURE = ']bJiA';
const GLUE = '-m]p{';
const WIDTH = '37cRH(';
const HEIGHT = '7WC+N';
const WIND = ' 94E';

const SIDES = [
	[1, 0],
	[0, 1],
	[-1, 0],
	[0, -1],
];
/** Valeurs du programme. */
const [PI, QUARTER] = [3.14, 1.57];
const RADIUS = 7;
/** Distance des pieds au centre. */
const BODY = RADIUS + 2;
/** Opacité à partir de laquelle un pixel est du sol. */
const SOLID = 50;
const [UNKNOWN, FREE, FULL] = [0, 1, 2];

const [WEIGHT, AIR, BOUNCE, GRIP] = [0.5, 0.98, 0.5, 3];
const MAX_BOUNCES = 20;
const GRIP_RANGE = 60;
export const SHELL_WEIGHT = 0.3;
const SHELL_BOUNCE = 0.7;
/** Un cosmo ou un obus finit toujours par s'arrêter, mais le robot n'attend pas. */
const MAX_IMAGES = 500;

export const JUMP = 12;
/** Plus grand écart avec l'angle opposé au sol. */
export const MAX_JUMP_ANGLE = 0.76;

/** Armes d'un soldat, le seul cosmo que les joueurs peuvent choisir : `slot` est leur place dans son inventaire. */
export const BAZOOKA = { id: 0, slot: 2, damage: 50, range: 50, hole: 40, push: 15, speed: 30, radius: 6, hasWind: true };
export const GRENADE = { id: 3, slot: 3, damage: 60, range: 75, hole: 60, push: 15, speed: 20, radius: 0, images: 100 };
export const RIFLE = { id: 11, slot: 1, damage: 15, range: 25, hole: 25, push: 2, speed: 500, radius: 0, images: 2 };
/** Le bord d'un trou garde un peu de sol. */
const EDGE = 0.3;
/** Du centre d'un cosmo au départ de son obus. */
export const MUZZLE = RADIUS + BAZOOKA.radius + 1;
/** Distance à partir de laquelle les dégâts baissent. */
const FULL_DAMAGE = 6;

function wrap(angle) {
	while (angle > PI) {
		angle -= 2 * PI;
	}
	while (angle < -PI) {
		angle += 2 * PI;
	}
	return angle;
}

const turn = side => ((side % 4) + 4) % 4;

export class Battle {
	cosmos;
	wind;
	#width;
	#height;
	#picture;
	#glue;
	/** Lire un pixel du programme est lent : chacun n'est lu qu'une fois. */
	#pixels;
	/** Explosion essayée. */
	#hole = null;

	constructor(game) {
		this.wind = game[WIND];
		this.#width = game[WIDTH];
		this.#height = game[HEIGHT];
		this.#picture = game[PICTURE];
		this.#glue = game[GLUE];
		this.#pixels = new Uint8Array(this.#width * this.#height);
		this.cosmos = Array.from(game[COSMOS], cosmo => ({
			cosmo,
			isOwn: cosmo[IS_OWN],
			life: cosmo[LIFE],
			x: cosmo[X],
			y: cosmo[Y],
			ground: cosmo[GROUND],
			angle: cosmo[ANGLE],
		}));
	}

	get size() {
		return [this.#width, this.#height];
	}

	isFree(x, y) {
		if (x < 0 || y < 0 || x >= this.#width || y >= this.#height) {
			return true;
		}
		const i = y * this.#width + x;
		if (this.#pixels[i] === UNKNOWN) {
			this.#pixels[i] = this.#picture.getPixel32(x, y) >>> 24 < SOLID ? FREE : FULL;
		}
		const hole = this.#hole;
		return this.#pixels[i] === FREE || (hole !== null && (x + 0.5 - hole.x) ** 2 + (y + 0.5 - hole.y) ** 2 < hole.square);
	}

	#isGlue(x, y) {
		return this.#glue.getPixel32(x, y) >>> 24 > 0;
	}

	/** Fait le tour du sol, d'un pixel. */
	#walk(place, way) {
		for (let i = 0; i < 4; i++) {
			const next = turn(place.ground - way);
			const [x, y] = [place.x + SIDES[next][0], place.y + SIDES[next][1]];
			if (this.isFree(x, y)) {
				const [groundX, groundY] = [x + SIDES[place.ground][0], y + SIDES[place.ground][1]];
				if (this.isFree(groundX, groundY)) {
					place.x = groundX;
					place.y = groundY;
					place.ground = turn(place.ground + way);
				} else {
					place.x = x;
					place.y = y;
				}
				return;
			}
			place.ground = next;
		}
	}

	#findAngle({ x, y, ground }) {
		let [dx, dy] = [0, 0];
		for (const way of [-1, 1]) {
			const place = { x, y, ground };
			for (let i = 0; i < 3; i++) {
				this.#walk(place, way);
				dx += SIDES[place.ground][0];
				dy += SIDES[place.ground][1];
			}
		}
		return wrap(Math.atan2(dy, dx) + PI);
	}

	/** Colle le corps au sol le plus proche. */
	#grip(body, range = GRIP_RANGE) {
		const isOut = this.isFree(body.x, body.y);
		let [side, distance] = [null, range];
		for (const [i, [dx, dy]] of SIDES.entries()) {
			for (let step = 1; step < distance; step++) {
				if (this.isFree(body.x + dx * step, body.y + dy * step) !== isOut) {
					[side, distance] = [i, step];
				}
			}
		}
		if (side !== null) {
			const steps = isOut ? distance - 1 : distance;
			body.x += SIDES[side][0] * steps;
			body.y += SIDES[side][1] * steps;
			body.ground = isOut ? side : turn(side + 2);
			body.angle = this.#findAngle(body);
		}
	}

	#isStable({ x, y, ground, angle }) {
		return Math.abs(wrap(-QUARTER - angle)) < QUARTER || this.#isGlue(x + SIDES[ground][0], y + SIDES[ground][1]);
	}

	/** Une image de vol, d'un pixel à l'autre. `onBounce(dx, dy)` peut arrêter le corps : son temps restant est `left`. */
	#fly(body, isFree, onBounce) {
		body.left = 1;
		body.speedX = body.vx;
		body.speedY = body.vy;
		while (body.left > 0) {
			const { speedX, speedY } = body;
			// Le signe dit le côté. Sans temps, le programme va toujours vers la gauche ou le haut.
			const timeX = speedX > 0 ? (1 - body.partX) / speedX : speedX < 0 ? body.partX / speedX : Infinity;
			const timeY = speedY > 0 ? (1 - body.partY) / speedY : speedY < 0 ? body.partY / speedY : Infinity;
			const isX = Math.abs(timeX) < Math.abs(timeY);
			const time = Math.abs(isX ? timeX : timeY);
			if (time > body.left) {
				body.partX += speedX * body.left;
				body.partY += speedY * body.left;
				return;
			}
			body.partX += speedX * time;
			body.partY += speedY * time;
			body.left -= time;
			const way = Math.sign(isX ? timeX : timeY) || -1;
			const [dx, dy] = isX ? [way, 0] : [0, way];
			if (isFree(body.x + dx, body.y + dy)) {
				body.x += dx;
				body.y += dy;
				body.partX -= dx;
				body.partY -= dy;
			} else {
				onBounce(dx, dy);
			}
		}
	}

	/** Où s'arrête un cosmo qui s'envole, null s'il tombe de la carte. */
	launch(from, angle, speed, isJump) {
		const body = { ...from, partX: 0.5, partY: 0.5, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed };
		const isFree = (x, y) => this.isFree(x, y);
		let [bounces, isDown] = [0, false];
		const onBounce = (dx, dy) => {
			if (dx !== 0) {
				body.speedX *= -BOUNCE;
				body.vx *= -BOUNCE;
			} else {
				body.speedY *= -BOUNCE;
				body.vy *= -BOUNCE;
			}
			const isTired = bounces > MAX_BOUNCES;
			if (isJump || isTired || Math.hypot(body.vx, body.vy) < GRIP || this.#isGlue(body.x + dx, body.y + dy)) {
				this.#grip(body);
				if (isTired || this.#isStable(body)) {
					this.#grip(body);
					body.left = 0;
					isDown = true;
					return;
				}
			}
			bounces++;
		};
		for (let image = 0; image < MAX_IMAGES && !isDown; image++) {
			body.vx *= AIR;
			body.vy = body.vy * AIR + WEIGHT;
			this.#fly(body, isFree, onBounce);
			if (body.y > this.#height + 10) {
				return null;
			}
		}
		const { x, y, ground, angle: stable } = body;
		return { ...from, x, y, ground, angle: stable };
	}

	/** Place d'un cosmo posé près d'un point, null s'il n'y tient pas. */
	settle(x, y, range) {
		const body = { x, y, ground: null, angle: null };
		this.#grip(body, range);
		return body.ground !== null && this.#isStable(body) ? body : null;
	}

	center({ x, y, angle }) {
		return { x: x + Math.cos(angle) * BODY, y: y + Math.sin(angle) * BODY };
	}

	/** Où explose un tir, null s'il sort de la carte. `cosmos` sont ceux qu'il peut toucher. */
	shoot(from, { weapon, angle, power }, cosmos) {
		const centers = cosmos.map(one => this.center(one));
		const isFree = (x, y) => {
			for (const center of centers) {
				if ((x + 0.5 - center.x) ** 2 + (y + 0.5 - center.y) ** 2 < RADIUS ** 2) {
					return false;
				}
			}
			return this.isFree(x, y);
		};
		const center = this.center(from);
		const distance = RADIUS + weapon.radius + 1;
		const speed = (power ?? 1) * weapon.speed;
		const shell = {
			x: Math.trunc(center.x + Math.cos(angle) * distance),
			y: Math.trunc(center.y + Math.sin(angle) * distance),
			partX: 0.5,
			partY: 0.5,
			vx: Math.cos(angle) * speed,
			vy: Math.sin(angle) * speed,
		};
		let isDone = false;
		const canBounce = weapon === GRENADE && this.isFree(shell.x, shell.y);
		let weight = weapon === RIFLE ? 0 : SHELL_WEIGHT;
		const onBounce = (dx, dy) => {
			shell.left = 0;
			if (!canBounce) {
				isDone = true;
				return;
			}
			const ground = SIDES.findIndex(side => side[0] === dx && side[1] === dy);
			const normal = this.#findAngle({ x: shell.x, y: shell.y, ground });
			const next = wrap(normal - wrap(Math.atan2(shell.vy, shell.vx) + PI - normal));
			const rest = Math.hypot(shell.vx, shell.vy) * SHELL_BOUNCE;
			shell.partX = 0.5;
			shell.partY = 0.5;
			const isStuck = this.#isGlue(shell.x + dx, shell.y + dy);
			shell.vx = isStuck ? 0 : Math.cos(next) * rest;
			shell.vy = isStuck ? 0 : Math.sin(next) * rest;
			weight = isStuck ? 0 : weight;
		};
		for (let image = 1; image <= (weapon.images ?? MAX_IMAGES); image++) {
			shell.vx += weapon.hasWind ? this.wind : 0;
			shell.vy += weight;
			this.#fly(shell, isFree, onBounce);
			if (isDone || (canBounce && image === weapon.images)) {
				return { x: shell.x, y: shell.y };
			}
			if (shell.y > this.#height + 30) {
				return null;
			}
		}
		return null;
	}

	/** Ce que devient chaque cosmo après une explosion : ceux qui n'y sont pas ne changent pas. */
	explode({ x, y }, weapon, cosmos) {
		const dice = new OldRandom(Math.trunc(x + y));
		const range = weapon.range + RADIUS;
		const pushed = cosmos.map(one => {
			const [dx, dy] = [one.x + Math.cos(one.angle) * 2 - x, one.y + Math.sin(one.angle) * 2 - y];
			const distance = Math.hypot(dx, dy);
			if (distance >= weapon.range) {
				return null;
			}
			const angle = Math.atan2(dy, dx) + (dice.rand() * 2 - 1) * 0.2;
			const force = Math.max(0, Math.min(1, 1 - (distance - FULL_DAMAGE) / range));
			return { angle, speed: force * weapon.push, damage: Math.trunc(force * weapon.damage) };
		});
		this.#hole = { x, y, square: (weapon.hole - EDGE) ** 2 };
		const next = cosmos.map((one, i) => {
			if (pushed[i] === null) {
				return one;
			}
			const { angle, speed, damage } = pushed[i];
			const life = Math.max(0, one.life - damage);
			const place = life === 0 ? null : this.launch(one, angle, speed, false);
			return place === null ? { ...one, life: 0 } : { ...place, life };
		});
		this.#hole = null;
		return next;
	}
}

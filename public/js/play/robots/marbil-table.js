/** Table de Marbils, avec la physique exacte du programme : le robot essaie ses tirs ici avant d'en choisir un. */
const [FREE, WHITE] = [0, 3];
/** Points d'une bille prise, et d'une bille qui change de couleur. */
const [TAKEN, TURNED] = [4, 1];

// Physique du programme : tout ralentit de la même façon, donc les billes vont en ligne droite d'un choc au suivant.
const RADIUS = 12;
const REACH = (2 * RADIUS) ** 2;
const [RIGHT, BOTTOM] = [300 - RADIUS, 286 - RADIUS];
const FRICTION = 0.97;
const BOUNCE = 1.1;
const MAX_SPEED = 26;
/** Le programme arrête tout, à la fin d'une image, quand la somme des vitesses est plus petite. */
const MIN_SPEED = 0.5;

/** Chemin jusqu'au bord, à cette vitesse. */
const reachWall = (place, speed, end) => (speed < 0 ? (RADIUS - place) / speed : speed > 0 ? (end - place) / speed : Infinity);

/** Chemin jusqu'au choc de deux billes. */
function reachBall(a, b) {
	const [dx, dy, vx, vy] = [b.x - a.x, b.y - a.y, a.vx - b.vx, a.vy - b.vy];
	const nearing = dx * vx + dy * vy;
	if (nearing <= 0) {
		return Infinity;
	}
	const square = vx * vx + vy * vy;
	const left = nearing * nearing - square * (dx * dx + dy * dy - REACH);
	return left <= 0 ? Infinity : (nearing - Math.sqrt(left)) / square;
}

function findShock(balls) {
	const shock = { way: Infinity, ball: null, other: null, isSide: false };
	const keep = (way, ball, other, isSide) => {
		if (way >= 0 && way < shock.way) {
			Object.assign(shock, { way, ball, other, isSide });
		}
	};
	balls.forEach((ball, i) => {
		keep(reachWall(ball.x, ball.vx, RIGHT), ball, null, true);
		keep(reachWall(ball.y, ball.vy, BOTTOM), ball, null, false);
		for (let j = i + 1; j < balls.length; j++) {
			keep(reachBall(ball, balls[j]), ball, balls[j], false);
		}
	});
	return shock;
}

function collide(a, b) {
	const [dx, dy] = [b.x - a.x, b.y - a.y];
	const push = ((a.vx - b.vx) * dx + (a.vy - b.vy) * dy) / (dx * dx + dy * dy);
	a.vx -= push * dx;
	a.vy -= push * dy;
	b.vx += push * dx;
	b.vy += push * dy;
}

/** Tire la bille blanche : points du joueur, billes prises, et table une fois tout arrêté. */
export function shoot(places, { angle, power }, own) {
	let balls = places.map(ball => ({ ...ball, vx: 0, vy: 0 }));
	const white = balls.find(({ color }) => color === WHITE);
	Object.assign(white, { vx: Math.cos(angle) * power * MAX_SPEED, vy: Math.sin(angle) * power * MAX_SPEED });
	let [score, taken, total] = [0, 0, 0];
	for (;;) {
		const shock = findShock(balls);
		const speed = balls.reduce((sum, { vx, vy }) => sum + Math.hypot(vx, vy), 0);
		const now = Math.log(1 - total * (1 - FRICTION)) / Math.log(FRICTION);
		const lastImage = Math.max(Math.ceil(now), Math.floor(Math.log(MIN_SPEED / speed) / Math.log(FRICTION)) + 1);
		const end = (1 - FRICTION ** lastImage) / (1 - FRICTION) - total;
		const way = Math.min(shock.way, end);
		for (const ball of balls) {
			ball.x += ball.vx * way;
			ball.y += ball.vy * way;
		}
		if (end <= shock.way) {
			return { score, taken, balls };
		}
		total += way;
		const { ball, other, isSide } = shock;
		if (other === null) {
			ball[isSide ? 'vx' : 'vy'] *= -BOUNCE;
			continue;
		}
		collide(ball, other);
		if (ball !== white && other !== white) {
			continue;
		}
		// Une bille touchée prend la couleur du joueur, qui prend les siennes. Celles de l'adversaire deviennent libres.
		const touched = ball === white ? other : ball;
		if (touched.color === own) {
			balls = balls.filter(one => one !== touched);
			score += TAKEN;
			taken++;
		} else {
			touched.color = touched.color === FREE ? own : FREE;
			score += TURNED;
		}
	}
}

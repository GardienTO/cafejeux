const FADE = 10;

/** Vitesses en pixels par image. */
export class Particle {
	x = 0;
	y = 0;
	vx = 0;
	vy = 0;
	weight = 0;
	friction = 1;
	angle = 0;
	spin = 0;
	size = 1;
	growth = 1;
	/** Hauteur au-dessus du sol, négative vers le haut. Ne sert qu'avec `gravity` : la particule rebondit alors. */
	z = 0;
	vz = 0;
	gravity = 0;
	life = Infinity;

	constructor(values) {
		Object.assign(this, values);
	}

	update() {
		if (this.gravity > 0) {
			this.vz = (this.vz + this.gravity) * 0.98;
			this.z += this.vz;
			if (this.z > 0) {
				this.vz *= -0.7;
				this.z = 0;
			}
		}
		this.size *= this.growth;
		this.angle += this.spin;
		this.vy += this.weight;
		this.vx *= this.friction;
		this.vy *= this.friction;
		this.x += this.vx;
		this.y += this.vy;
		this.life -= 1;
	}

	get alive() {
		return this.life >= 0;
	}

	get presence() {
		return Math.min(Math.max(this.life, 0) / FADE, 1);
	}
}

export function updateAll(particles) {
	particles.forEach(particle => particle.update());
	return particles.filter(particle => particle.alive);
}

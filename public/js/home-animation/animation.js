import { frame } from './art.js';
import { HEIGHT, WIDTH, createLayer, drawLayer, paint } from './drawing.js';
import { Expanz } from './expanz.js';
import { Magmax } from './magmax.js';
import { Miniwar } from './miniwar.js';
import { TURN, between } from './random.js';

const SCENES = [Magmax, Expanz, Miniwar];

/** La scène suivante apparaît par des trous qui grandissent dans la dernière image de la précédente. */
class Transition {
	holes = Array.from({ length: 10 }, (_, i) => ({
		x: i === 0 ? WIDTH / 2 : between(0, WIDTH),
		y: i === 0 ? HEIGHT / 2 : between(0, HEIGHT),
		radius: between(0.5, 1.5),
	}));
	previous = createLayer();

	constructor(scene) {
		scene.draw(this.previous);
	}

	get finished() {
		return this.holes[0].radius > 150;
	}

	update() {
		this.holes.forEach(hole => (hole.radius *= 1.2));
	}

	apply(context) {
		drawLayer(context, this.previous);
		context.beginPath();
		for (const { x, y, radius } of this.holes) {
			context.moveTo(x + radius, y);
			context.arc(x, y, radius, 0, TURN);
		}
		context.clip();
	}
}

export class Animation {
	index = 0;
	scene = new SCENES[0]();
	transition = null;

	update() {
		this.scene.update();
		if (this.scene.finished) {
			this.transition = new Transition(this.scene);
			this.index = (this.index + 1) % SCENES.length;
			this.scene = new SCENES[this.index]();
		}
		this.transition?.update();
		if (this.transition?.finished) {
			this.transition = null;
		}
	}

	draw(context) {
		context.save();
		this.transition?.apply(context);
		this.scene.draw(context);
		context.restore();
		paint(context, frame);
	}
}

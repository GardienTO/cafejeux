import { publish } from './names.js';

const SIZE = 1000;

/**
 * Dit quels clips sont devant les autres : chaque plan est une plage de profondeurs. Fonctionne comme la classe du même
 * nom publiée par Motion Twin, car les jeux dépendent des profondeurs qu'elle donne.
 */
export class DepthManager {
	#root;
	#plans = [];
	#count = 0;

	constructor(root) {
		this.#root = root;
	}

	getMC() {
		return this.#root;
	}

	attach(symbol, plan) {
		const place = this.#reserve(plan);
		return place.keep(this.#root.attachMovie(symbol, `${symbol}@${++this.#count}`, place.depth, null));
	}

	attachBitmap(bitmap, plan) {
		this.#root.attachBitmap(bitmap, this.#reserve(plan).depth);
	}

	empty(plan) {
		const place = this.#reserve(plan);
		return place.keep(this.#root.createEmptyMovieClip(`empty@${++this.#count}`, place.depth));
	}

	reserve(clip, plan) {
		const place = this.#reserve(plan);
		place.keep(clip);
		return place.depth;
	}

	swap(clip, plan) {
		const old = Math.floor(clip.getDepth() / SIZE);
		if (old === plan) {
			return;
		}
		const { clips } = this.#open(old);
		const i = clips.indexOf(clip);
		if (i >= 0) {
			clips[i] = null;
		}
		clip.swapDepths(this.reserve(clip, plan));
	}

	under(clip) {
		const { plan, clips, i } = this.#find(clip);
		if (clips[i] === clip) {
			clips[i] = null;
			clips.unshift(clip);
			this.compact(plan);
		}
	}

	/** Quat le demande avant que son plateau existe. */
	over(clip) {
		if (clip === undefined) {
			return;
		}
		const { plan, clips, i } = this.#find(clip);
		if (clips[i] === clip) {
			clips[i] = null;
			clip.swapDepths(this.reserve(clip, plan));
		}
	}

	/** Oublie les clips retirés, et reprend leurs profondeurs. */
	compact(plan) {
		const { clips } = this.#open(plan);
		const kept = clips.filter(clip => clip?._name !== undefined);
		kept.forEach((clip, i) => clip.swapDepths(plan * SIZE + i));
		clips.splice(0, clips.length, ...kept);
	}

	clear(plan) {
		this.#open(plan)
			.clips.splice(0)
			.forEach(clip => clip?.removeMovieClip?.());
	}

	/** Met devant les clips les plus bas de la scène. */
	ysort(plan) {
		const { clips } = this.#open(plan);
		for (let i = 1; i < clips.length; i++) {
			const clip = clips[i];
			let j = i;
			for (; j > 0 && clips[j - 1]?._y > clip?._y; j--) {
				clip.swapDepths(clips[j - 1]);
				clips[j] = clips[j - 1];
			}
			clips[j] = clip;
		}
	}

	destroy() {
		this.#plans.forEach((_, plan) => this.clear(plan));
	}

	#open(plan) {
		this.#plans[plan] ??= { clips: [] };
		return this.#plans[plan];
	}

	#find(clip) {
		const depth = clip.getDepth();
		const plan = Math.floor(depth / SIZE);
		return { plan, clips: this.#open(plan).clips, i: depth - plan * SIZE };
	}

	#reserve(plan) {
		const { clips } = this.#open(plan);
		if (clips.length === SIZE) {
			this.compact(plan);
		}
		const i = clips.push(null) - 1;
		return {
			depth: plan * SIZE + i,
			keep(clip) {
				clips[i] = clip;
				return clip;
			},
		};
	}
}

publish(DepthManager, {
	attach: '*=_p_',
	attachBitmap: ';_dAm',
	clear: '+tq5)',
	compact: ']bu40',
	destroy: ',}2X (',
	empty: '18wU*',
	getMC: ']1sj+',
	over: '08M8',
	reserve: '(GbB}',
	swap: '+2NA',
	under: '}oQA7',
	ysort: '9(K ;',
});

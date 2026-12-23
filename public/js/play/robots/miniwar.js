import { endTurn, goOn, listPairs, pickBest } from './choices.js';
import { BAZOOKA, Battle, GRENADE, JUMP, MAX_JUMP_ANGLE, MUZZLE, RIFLE, SHELL_WEIGHT } from './miniwar-battle.js';

// Préparation : les joueurs posent leurs cosmos tour à tour, le premier au milieu de leur zone.
const IS_PREPARING = '*vYBP';
const PER_TEAM = 3;
const SOLDIER = 0;
const CONSTANTS = '*r';
const MAPS = '=+U{8(';
const MAP = '-]A';
const ZONES = '8Uuv';
const NUMBER = ' iFR-';
const ZONE = 100;
/** Le programme cherche le sol à cette distance de la souris. */
const NEAR = 20;

// Bataille
const [OWN, THEIRS] = ['=7c+G', '2cCh;('];
const ACTIVE = '06j}d';
/** Images restantes après un tir, pour s'éloigner : null avant. */
const TIME_LEFT = '1]y5E(';
const INVENTORY = '[N9Mh';
const LEFT = '(_A(';

/**
 * Par niveau : sauts avant un tir, directions essayées, plus grandes erreurs de visée (en radians et en part de la
 * force), et places dont le robot étudie tous les tirs.
 */
const LEVELS = [
	{ jumps: 0, ways: 7, error: 0.12, blur: 0.1, studied: 1 },
	{ jumps: 1, ways: 9, error: 0.035, blur: 0.03, studied: 3 },
	{ jumps: 2, ways: 17, error: 0, blur: 0, studied: 6 },
];
/** Durées de vol d'un obus, en images : la première est presque droite, la dernière monte très haut. */
const FLIGHTS = [8, 12, 16, 20, 25, 30, 36, 42, 50, 60, 70, 82, 96, 110];
/** Un obus peut tomber à côté, pour pousser l'adversaire de l'autre côté. */
const ASIDE = [-16, -8, 8, 16];
const GRENADE_ANGLES = 24;
const GRENADE_POWERS = [0.2, 0.35, 0.5, 0.65, 0.8, 1];
/** Le fusil ne finit pas le tour : le robot s'en sert dès qu'il touche. */
const ENOUGH = 8;
/** Deux places plus proches que cela se valent. */
const SPACING = 14;

const KILL = 60;
const VICTORY = 500;
const MISSED = -20;

/** Tirs essayés avant de laisser la page respirer : voir Robot. */
const PAUSE = 5;

const measure = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

const findTop = (list, score) => list.map(one => [score(one), one]).reduce((a, b) => (b[0] > a[0] ? b : a))[1];

function* prepare(game, { classes, random }) {
	const count = game[OWN].length;
	if (count === PER_TEAM) {
		return endTurn(2, null);
	}
	const [x, y] =
		count === 0
			? classes[CONSTANTS][MAPS][game[MAP]][ZONES][game[NUMBER]]
			: yield* choosePlace(new Battle(game), random);
	const isLast = count === PER_TEAM - 1 && game[THEIRS].length === PER_TEAM;
	return (isLast ? goOn : endTurn)(1, SOLDIER, x, y);
}

/** Un cosmo se pose près d'un autre du joueur, assez loin pour qu'un tir ne touche pas les deux. */
function* choosePlace(battle, random) {
	const own = battle.cosmos.filter(({ isOwn }) => isOwn);
	const places = [];
	for (const one of own) {
		for (const [n, [i, j]] of listPairs(21, 21).entries()) {
			if (n % PAUSE === 0) {
				yield;
			}
			const place = battle.settle(one.x + (i - 10) * 9, one.y + (j - 10) * 9, NEAR);
			if (place !== null && measure(place, one) < ZONE - 1) {
				places.push(place);
			}
		}
	}
	const score = place =>
		rateSafety(battle, place, []) + Math.min(80, ...battle.cosmos.map(one => measure(place, one))) / 2 + random() * 6;
	const rated = [];
	for (const [n, place] of places.entries()) {
		if (n % PAUSE === 0) {
			yield;
		}
		rated.push([place, score(place)]);
	}
	const { x, y } = pickBest(rated, ([, points]) => points, random)?.[0] ?? own[0];
	return [x, y];
}

/** Une explosion peut jeter un cosmo dans le vide, ou en toucher plusieurs. */
function rateSafety(battle, place, friends) {
	const falls = [-2.6, -0.5].filter(angle => battle.launch(place, angle, 13, false) === null).length;
	const crowd = friends.filter(one => measure(one, place) < 70).length;
	return -8 * falls - 5 * crowd;
}

/** Un tour du robot : où aller, avec quoi tirer et vers où. */
class Turn {
	#battle;
	#me;
	#friends;
	#enemies;
	#level;
	#random;

	constructor(game, { random, level }) {
		this.#battle = new Battle(game);
		this.#me = this.#battle.cosmos.find(({ cosmo }) => cosmo === game[ACTIVE]);
		this.#friends = this.#battle.cosmos.filter(one => one.isOwn && one !== this.#me);
		this.#enemies = this.#battle.cosmos.filter(({ isOwn }) => !isOwn);
		this.#level = LEVELS[level];
		this.#random = random;
	}

	/** Places atteintes en quelques sauts, avec les angles de ces sauts. */
	*#findPlaces(jumps, ways) {
		const places = [{ place: this.#me, path: [] }];
		for (let from = 0; from < places.length && places[from].path.length < jumps; from++) {
			yield;
			const { place, path } = places[from];
			for (let i = 0; i < ways; i++) {
				const angle = place.angle + ((i / (ways - 1)) * 2 - 1) * MAX_JUMP_ANGLE;
				const next = this.#battle.launch(place, angle, JUMP, true);
				if (next !== null && places.every(other => measure(other.place, next) > SPACING)) {
					places.push({ place: next, path: [...path, angle] });
				}
			}
		}
		return places;
	}

	#rate(before, after) {
		let score = 0;
		after.forEach((one, i) => {
			const loss = before[i].life - one.life + (one.life === 0 ? KILL : 0);
			score += one.isOwn ? -1.5 * loss : loss;
		});
		const isOver = isOwn => after.every(one => one.isOwn !== isOwn || one.life === 0);
		return score + (isOver(false) ? VICTORY : 0) - (isOver(true) ? VICTORY : 0);
	}

	#tryShot(place, shot) {
		const cosmos = this.#battle.cosmos.map(one => (one === this.#me ? place : one));
		const end = this.#battle.shoot(place, shot, cosmos);
		if (end === null) {
			return { ...shot, score: MISSED };
		}
		const nearest = Math.min(...this.#enemies.map(enemy => measure(enemy, end)));
		const isNear = cosmos.some(one => measure(one, end) < shot.weapon.range + 5);
		const score = isNear ? this.#rate(cosmos, this.#battle.explode(end, shot.weapon, cosmos)) : 0;
		// Creuser vers l'adversaire vaut mieux que rien.
		return { ...shot, score: score - nearest / 50 };
	}

	*#findBest(place, shots) {
		let best = { score: MISSED };
		for (const [i, shot] of shots.entries()) {
			if (i % PAUSE === 0) {
				yield;
			}
			const tried = this.#tryShot(place, shot);
			best = tried.score > best.score ? tried : best;
		}
		return best;
	}

	/** Tirs au bazooka qui passent par un point : un par durée de vol. */
	#aim(place, target) {
		const center = this.#battle.center(place);
		return FLIGHTS.flatMap(time => {
			const fall = [this.#battle.wind, SHELL_WEIGHT].map(push => (push * (time + 1)) / 2);
			let [vx, vy, start] = [0, 0, center];
			for (let i = 0; i < 3; i++) {
				vx = (target.x - start.x) / time - fall[0];
				vy = (target.y - start.y) / time - fall[1];
				const speed = Math.hypot(vx, vy);
				start = { x: center.x + (vx / speed) * MUZZLE, y: center.y + (vy / speed) * MUZZLE };
			}
			const power = Math.hypot(vx, vy) / BAZOOKA.speed;
			return power > 1 ? [] : [{ weapon: BAZOOKA, angle: Math.atan2(vy, vx), power }];
		});
	}

	#listGrenades() {
		return GRENADE_POWERS.flatMap(power =>
			Array.from({ length: GRENADE_ANGLES }, (_, i) => ({
				weapon: GRENADE,
				angle: ((i + this.#random()) / GRENADE_ANGLES) * 2 * Math.PI - Math.PI,
				power,
			})),
		);
	}

	#listRifles(place) {
		const center = this.#battle.center(place);
		return this.#enemies.map(enemy => {
			const target = this.#battle.center(enemy);
			return { weapon: RIFLE, angle: Math.atan2(target.y - center.y, target.x - center.x), power: null };
		});
	}

	#play(path, shot) {
		const jumps = path.map(angle => goOn(4, angle, JUMP));
		if (shot.score <= MISSED) {
			return [...jumps, endTurn(2, null)];
		}
		const { weapon, angle, power } = shot;
		const blur = size => (this.#random() * 2 - 1) * size;
		return [
			...jumps,
			goOn(7, weapon.id, null),
			goOn(
				5,
				weapon.id,
				weapon.slot,
				angle + blur(this.#level.error),
				power === null ? null : Math.min(1, power * (1 + blur(this.#level.blur))),
			),
		];
	}

	*fight(inventory) {
		const has = weapon => inventory[weapon.slot][LEFT] !== 0;
		const { jumps, ways, studied } = this.#level;
		const plans = [];
		for (const { place, path } of yield* this.#findPlaces(jumps, ways)) {
			plans.push({
				place,
				path,
				safety: rateSafety(this.#battle, place, this.#friends),
				rifle: yield* this.#findBest(place, has(RIFLE) ? this.#listRifles(place) : []),
				shot: yield* this.#findBest(
					place,
					this.#enemies.flatMap(enemy => this.#aim(place, this.#battle.center(enemy))),
				),
			});
		}
		const { path, rifle } = findTop(plans, plan => plan.rifle.score + plan.shot.score / 2 - plan.path.length);
		if (rifle.score >= ENOUGH) {
			return this.#play(path, rifle);
		}

		const score = plan => plan.shot.score + plan.safety - plan.path.length;
		plans.sort((a, b) => score(b) - score(a)).splice(studied);
		for (const plan of plans) {
			const shots = this.#enemies.flatMap(enemy => {
				const { x, y } = this.#battle.center(enemy);
				return ASIDE.flatMap(side => this.#aim(plan.place, { x: x + side, y }));
			});
			const other = yield* this.#findBest(plan.place, [...shots, ...(has(GRENADE) ? this.#listGrenades() : [])]);
			plan.shot = other.score > plan.shot.score ? other : plan.shot;
		}
		const best = findTop(plans, score);
		return this.#play(best.path, best.shot);
	}

	/** Après une grenade, le temps d'un saut. */
	*retreat() {
		const { path } = findTop(yield* this.#findPlaces(1, this.#level.ways), ({ place, path: jumps }) => {
			const seen = this.#enemies.filter(enemy => this.#canSee(enemy, place)).length;
			const nearest = Math.min(...this.#enemies.map(one => measure(one, place)));
			return rateSafety(this.#battle, place, this.#friends) - 4 * seen + nearest / 40 - 2 * jumps.length;
		});
		return path.map(angle => goOn(4, angle, JUMP));
	}

	#canSee(enemy, place) {
		const [from, to] = [this.#battle.center(enemy), this.#battle.center(place)];
		const shot = { weapon: RIFLE, angle: Math.atan2(to.y - from.y, to.x - from.x) };
		const end = this.#battle.shoot(enemy, shot, [place]);
		return end !== null && measure(end, to) < 12;
	}
}

export function* choose(game, context) {
	if (game[IS_PREPARING]) {
		return [yield* prepare(game, context)];
	}
	const active = game[ACTIVE];
	const timeLeft = active[TIME_LEFT] ?? null;
	const turn = new Turn(game, context);
	if (timeLeft === null) {
		return yield* turn.fight(active[INVENTORY]);
	}
	// Le programme finit lui-même le tour.
	return timeLeft > 0 && context.level > 0 ? yield* turn.retreat() : [];
}

import { X, Y, endTurn, pickBest } from './choices.js';
import { shoot } from './marbil-table.js';

const TABLE = '{p39';
const BALLS = '9Z(8';
const COLOR = '*J}8)';
const [OWN_COLOR, OTHER_COLOR] = ['1Vt}d', '*(B7+('];
/** Billes prises par chaque couleur : la première porte le numéro 1. */
const SCORES = '-nvL6';
const TO_WIN = 5;

/** Le programme reçoit des nombres entiers. */
const PRECISION = 10_000;

/**
 * Tirs étudiés, et plus grande erreur de visée, en radians. Pour ses meilleurs tirs (`replies`), le robot regarde ce que
 * l'adversaire peut faire ensuite.
 */
const LEVELS = [
	{ angles: 16, powers: [1], error: 0.09, replies: 0 },
	{ angles: 48, powers: [0.55, 1], error: 0.025, replies: 0 },
	{ angles: 90, powers: [0.55, 0.8, 1], error: 0.006, replies: 10 },
];
const REPLIES = { angles: 48, powers: [1] };
const FEAR = 0.7;
/** Points d'une victoire. */
const VICTORY = 100;
/** Tirs étudiés avant de laisser la page respirer : voir Robot. */
const PAUSE = 20;

function listShots({ angles, powers }, random) {
	return powers.flatMap(power =>
		Array.from({ length: angles }, (_, i) => {
			const angle = (((i + random()) / angles) * 2 - 1) * Math.PI;
			return { power, angle: Math.trunc(angle * PRECISION) / PRECISION };
		}),
	);
}

function* rateShots(places, shots, own, needed) {
	for (const [i, shot] of shots.entries()) {
		if (i % PAUSE === 0) {
			yield;
		}
		const { score, taken, balls } = shoot(places, shot, own);
		Object.assign(shot, { score: score + (taken >= needed ? VICTORY : 0), balls });
	}
	return shots;
}

export function* choose(game, { level, random }) {
	const { error, replies, ...tried } = LEVELS[level];
	const balls = game[TABLE][BALLS];
	const places = balls.map(ball => ({ x: ball[X], y: ball[Y], color: ball[COLOR] }));
	const [own, other] = [game[OWN_COLOR], game[OTHER_COLOR]];
	const [needed, otherNeeded] = [own, other].map(color => TO_WIN - game[SCORES][color - 1]);
	const shots = yield* rateShots(places, listShots(tried, random), own, needed);
	if (replies > 0) {
		shots.sort((a, b) => b.score - a.score).splice(replies);
		for (const shot of shots) {
			const answers = yield* rateShots(shot.balls, listShots(REPLIES, random), other, otherNeeded);
			shot.score -= FEAR * Math.max(...answers.map(({ score }) => score));
		}
	}
	const { angle, power } = pickBest(shots, ({ score }) => score, random);
	const aim = Math.max(-Math.PI, Math.min(Math.PI, angle + (random() * 2 - 1) * error));
	return [
		endTurn(
			1,
			Math.trunc(aim * PRECISION),
			Math.trunc(power * PRECISION),
			Array.from(balls, ball => [ball[X], ball[Y]]),
		),
	];
}

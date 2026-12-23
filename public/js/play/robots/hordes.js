import { PLACES, TEAM, endTurn, goOn, pick, pickBest, sum } from './choices.js';

/** Nombres de citoyens à poser : pour ce tour, puis pour le suivant, que le joueur voit aussi. */
const CITIZENS = '6K[*y';
const COUNT = '}[R4,(';
const OWNER = '{JTQ6';
const IS_DISABLED = '}i3;,';
const IS_PROTECTED = '-[Dd9';
const CONSTANTS = '=(,aA';
/** Places voisines d'une autre, pour les rangées paires et impaires. */
const AROUND = ['+JerT', '*JerT'];
const [COLUMN, ROW] = ['_propfixed0', '_propfixed1'];

const PANEL = '+LT;C(';
/** Un élément du panneau porte le numéro de son option, plus un. */
const FRAME = '8T47D(';
/** Choisit une option : seules les places où elle peut servir restent actives. */
const CHOOSE = '234X=(';
const CHOSEN = ',-ASl';
const RESET_PLACES = '4Jv{G(';
const RESET_PANEL = ')NN6i';
const NO_OPTION = -1;
/** Options qui ne finissent pas le tour : une unité de moins, une de plus, rejouer et changer de groupe. */
const [GUN, HELP, WATER, SWAP] = [1, 4, 5, 6];
/** Action de chaque option qui vise un groupe, et ce qu'elle lui ajoute. */
const AIMED = { [GUN]: { action: 6, change: -1 }, [HELP]: { action: 7, change: 1 } };

/** Groupes que l'adversaire peut avoir ensuite. Le robot ne regarde pas le vrai. */
const NEXT_COUNTS = [3, 4, 5, 6, 7];

/** Coups au hasard, et poids de ce que l'adversaire peut reprendre ensuite. */
const LEVELS = [
	{ mistakes: 0.4, fear: 0, hasOptions: false },
	{ mistakes: 0.05, fear: 1, hasOptions: false },
	{ mistakes: 0, fear: 1, hasOptions: true },
];
/** Une option sert quand elle change vraiment le coup, ou quand la partie va finir. */
const WORTHWHILE = 2.5;
const LAST_PLACES = 7;

function readTown(game, classes) {
	const spots = new Map();
	game[PLACES].forEach((column, x) =>
		column.forEach((place, y) => {
			if (place) {
				const isFree = !place[IS_DISABLED] && !place[IS_PROTECTED];
				const isOwn = place[OWNER] === game[TEAM];
				spots.set(`${x},${y}`, { x, y, isFree, count: place[COUNT], isOwn, isTheirs: place[OWNER] === !game[TEAM] });
			}
		}),
	);
	for (const spot of spots.values()) {
		spot.around = Array.from(classes[CONSTANTS][AROUND[spot.y % 2]], way =>
			spots.get(`${spot.x + way[COLUMN]},${spot.y + way[ROW]}`),
		).filter(next => next !== undefined);
	}
	return [...spots.values()];
}

/** Citoyens gagnés en posant ce groupe ici, moins ceux que l'adversaire peut reprendre ensuite. */
function rate(spot, free, count, fear) {
	// Les groupes voisins plus petits changent de camp.
	const won = spot.around.filter(next => next.count > 0 && !next.isOwn && next.count < count);
	const ownCount = next => (next === spot ? count : next.isOwn || won.includes(next) ? next.count : 0);
	const losses = NEXT_COUNTS.map(other =>
		Math.max(
			0,
			...free
				.filter(one => one !== spot)
				.map(one => sum(one.around, next => (ownCount(next) < other ? ownCount(next) : 0))),
		),
	);
	return sum(won, next => next.count) - (fear * sum(losses, loss => loss)) / losses.length;
}

function listOptions(game) {
	return game[PANEL].filter(item => item[IS_DISABLED] === false).map(item => item[FRAME] - 1);
}

/** Places où le programme permet cette option. */
function listTargets(game, town, option) {
	game[CHOOSE](option);
	const targets = town.filter(({ x, y }) => !game[PLACES][x][y][IS_DISABLED] && !game[PLACES][x][y][IS_PROTECTED]);
	const isAllowed = game[CHOSEN] === option;
	game[CHOSEN] = NO_OPTION;
	game[RESET_PLACES]();
	game[RESET_PANEL]();
	return isAllowed ? targets : [];
}

/** Option à jouer avant de poser le groupe, ou null. */
function chooseOption(game, town, free, measure, random) {
	const [count, next] = game[CITIZENS];
	const options = listOptions(game);
	const isLate = free.length <= LAST_PLACES;
	if (options.includes(SWAP) && next - count >= (isLate ? 1 : 3)) {
		return goOn(2, SWAP);
	}
	const before = measure();
	const shots = [GUN, HELP]
		.filter(option => options.includes(option))
		.flatMap(option => {
			const { action, change } = AIMED[option];
			return listTargets(game, town, option)
				.filter(({ isOwn, isTheirs }) => (change > 0 ? isOwn : isTheirs))
				.map(target => {
					target.count += change;
					const gain = measure() - before;
					target.count -= change;
					return { target, option, action, gain };
				});
		});
	const best = pickBest(shots, ({ gain }) => gain, random);
	if (best === null || (best.gain < WORTHWHILE && !isLate)) {
		return null;
	}
	return goOn(best.action, best.target.x, best.target.y, best.option, game[TEAM]);
}

export function choose(game, { classes, level, random }) {
	const { mistakes, fear, hasOptions } = LEVELS[level];
	const town = readTown(game, classes);
	const free = town.filter(({ isFree }) => isFree);
	const count = game[CITIZENS][0];
	const score = spot => rate(spot, free, count, fear);
	const option = hasOptions ? chooseOption(game, town, free, () => Math.max(...free.map(score)), random) : null;
	if (option !== null) {
		return option;
	}
	const { x, y } = random() < mistakes ? pick(free, random) : pickBest(free, score, random);
	const canReplay = hasOptions && free.length > 1 && listOptions(game).includes(WATER);
	if (canReplay && listTargets(game, town, WATER).some(spot => spot.x === x && spot.y === y)) {
		return goOn(1, x, y, count, game[TEAM], WATER);
	}
	return endTurn(1, x, y, count, game[TEAM], NO_OPTION);
}

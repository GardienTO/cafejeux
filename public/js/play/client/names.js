import { BUILD, hide } from '../../stage/language.js';

/**
 * Noms que les jeux partagent avec ce qui les chargeait. Motion Twin a rendu illisibles les noms de ses programmes :
 * ceux-ci viennent de la comparaison des jeux avec leur code source. Ne pas les changer.
 */
export const NAMES = {
	api: '}-VbH',
	bind: ']6=8H(',
	haxe: ' D(1',
	log: ']{i',
	trace: '-[Ra6',
	std: '3Wt',
	tools: '9K',
	depthManager: '+7U K',
	oldRandom: '6Nqp+(',
	timer: '{-kxL',
	player: '[8X6+',
	lib: '1ni',
	game: '44{N',
};

/**
 * Les jeux appellent les méthodes par leurs noms illisibles.
 *
 * @param {Record<string, string>} names nom de chaque méthode dans les jeux
 */
export function publish(type, names) {
	type[BUILD] = (...values) => new type(...values);
	Object.entries(names).forEach(([name, unreadable]) => hide(type.prototype, unreadable, type.prototype[name]));
	return type;
}

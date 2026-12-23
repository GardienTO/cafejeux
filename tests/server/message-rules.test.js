import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { opponentOf } from '../../server/game/duel.mjs';
import { InvalidMessageError, checkItems } from '../../server/game/message-rules.mjs';

const QUAT = 5, MINIWAR = 6;
const MOVE = '["Set",1,50,50,1,0]';
const RECORDED = JSON.parse(readFileSync(new URL('../support/recorded-games.json', import.meta.url), 'utf8'));

const check = (gameId, seat, turn, items) => checkItems({ gameId, turn, start: null }, seat, items);
const accepts = (gameId, seat, turn, items) => check(gameId, seat, turn, JSON.parse(items));
const refuses = (gameId, seat, turn, items, why) => assert.throws(() => accepts(gameId, seat, turn, items), InvalidMessageError, why);

for (const [game, messages] of Object.entries(RECORDED)) {
	test(`les messages d'une vraie partie sont acceptés : jeu ${game}`, () => {
		let turn = 1;
		for (const [seat, [, items]] of messages) {
			check(Number(game), seat, turn, items);
			if (items.some(([type]) => type === 'set')) turn = opponentOf(seat);
		}
	});
}
test('les faux messages sont refusés', () => {
	for (const [items, why] of [
		['[["set","turn",2]]', 'le tour passe sans un coup'],
		['[["set","turn",2],["data",null,true]]', 'avec un coup vide'],
		[`[["set","turn",2],["data",${MOVE},null]]`, "avec un coup qui n'est pas le dernier"],
		['[["set","turn",2],["echo"]]', 'avec autre chose'],
		[`[["set","turn",1],["data",${MOVE},true]]`, 'au même joueur'],
		[`[["set","turn",2],["data",${MOVE},true],["data",${MOVE},null]]`, 'puis continue'],
		[`[["data",${MOVE},true]]`, 'un dernier coup sans passer le tour'],
		['[["data",["Set",1,50,50,1],null]]', 'il manque un champ'],
		['[["data",["Set",2,50,50,1,0],null]]', 'action inconnue'],
		['[["data",["Init",0],null]]', 'la première action une deuxième fois'],
		['[["data",["Set",1,1e9,50,1,0],null]]', 'nombre énorme'],
		['[["data",["Set",1,1e999,50,1,0],null]]', 'nombre infini'],
		['[["data",["Set",1,50.5,50,1,0],null]]', 'demi-case'],
		['[["data",["Set",1,"50",50,1,0],null]]', 'texte'],
		['[["data",["1e9",1,50,50,1,0],null]]', 'nombre comme nom'],
		['[["set","time",1]]', 'élément inconnu'],
		['["data"]', 'pas un élément'],
	]) refuses(QUAT, 1, 1, items, why);
});
test("certains jeux seulement parlent pendant le tour de l'adversaire", () => {
	accepts(MINIWAR, 1, 2, '[["data",["Show",7,3,null],null]]');
	accepts(QUAT, 2, 2, `[["data",${MOVE},null]]`);
	refuses(QUAT, 1, 2, `[["data",${MOVE},null]]`);
});
test('les autres champs ont aussi des limites', () => {
	accepts(MINIWAR, 1, 1, '[["data",["Shot",5,1,2,-0.35,null],null]]');
	for (const field of ['1e5', '"Infinity"', '" 0x5F5E100 "', '[[[[[[[1]]]]]]]']) refuses(MINIWAR, 1, 1, `[["data",["Shot",5,1,2,${field},0.5],null]]`, field);
});
test('le premier joueur commence', () => {
	accepts(QUAT, 1, 1, '[["init",["Init",0],null]]');
	refuses(QUAT, 2, 2, '[["init",["Init",0],null]]');
});

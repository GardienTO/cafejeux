import assert from 'node:assert/strict';
import { test } from 'node:test';
import { amount, createLanguage } from '../../public/js/stage/language.js';

test("null n'est pas un nombre, comme dans Flash 8", () => {
	const { add } = createLanguage({ pathOf: () => null });
	assert.ok(Number.isNaN(amount(null)));
	assert.equal(amount(null) < 1, false);
	assert.equal(amount('12') * 1, 12);
	assert.ok(Number.isNaN(add(null, 1)));
	assert.equal(add(1, 2), 3);
	assert.equal(add('a', 2), 'a2');
});

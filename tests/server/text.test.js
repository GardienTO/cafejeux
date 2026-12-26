import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createSynchronousArrayLoader } from 'twing';
import { dayOf, fromLocal, toIso } from '../../server/core/clock.mjs';
import { Input } from '../../server/core/http.mjs';
import { format, formatChat } from '../../server/core/text.mjs';
import { createViews } from '../../server/core/view.mjs';
import { parseSearch } from '../../server/game/forums.mjs';
import { isAvatar } from '../../server/game/players.mjs';
import { InvalidRoomError, decodeRoom, encodeRoom } from '../../server/game/room-codec.mjs';

const renderSource = (source, context) => createViews(createSynchronousArrayLoader({ page: source })).render('page', context, { strict: true });

const FORMATTED = {
	'*gras* 2*3*4': '<strong>gras</strong> 2*3*4',
	'//italique// __souligné__': '<em>italique</em> <u>souligné</u>',
	'===Titre===\ntexte': '<h3>Titre</h3>texte',
	'[cite]mot[/cite]': '<cite>mot</cite>',
	'#2#rouge##': '<span class="color_2">rouge</span>',
	'a\nb': 'a<br/>b',
	':xmas: :x': ':xmas: <img src="img/smiley/icon_mad.gif" alt=":x"/>',
	'<b onclick="x">': '&lt;b onclick=&quot;x&quot;&gt;',
	'[lien]javascript:a(1)[/lien]': '[lien]javascript:a(1)[/lien]',
	'a\x010\x02b': 'a0b',
	'[lien=https://a.test/__b__?c=1&d=*2*]ici[/lien]':
		'<a href="https://a.test/__b__?c=1&amp;d=*2*" target="_blank" rel="noopener nofollow">ici</a>',
	['a'.repeat(40)]: `${'a'.repeat(30)} ${'a'.repeat(10)}`,
};
for (const [text, html] of Object.entries(FORMATTED)) test(`mise en forme : ${JSON.stringify(text)}`, () => { assert.equal(format(text), html); });
test('une discussion a seulement des sourires', () => {
	assert.ok(formatChat(' *salut*\n<b> :) ').startsWith('*salut* &lt;b&gt; <img '));
});

/** Le moteur de modèles n'échappe rien seul : voir core/view.mjs. */
test('les modèles échappent tout ce qui vient des joueurs', () => {
	const bad = '<b title="x">\'&', safe = '&lt;b title=&quot;x&quot;&gt;&#039;&amp;';
	for (const [source, expected] of [
		['{{ bad }}', safe],
		['{% block a %}{{ bad }}{% endblock %}{{ block("a") }}', safe + safe],
		['{% macro m(text) %}<i>{{ text }}</i>{% endmacro %}{% import _self as ui %}{{ ui.m(bad) }}', `<i>${safe}</i>`],
		['{% set text %}<i>{{ bad }}</i>{% endset %}{{ text|raw }}', `<i>${safe}</i>`],
		['{{ bad ? bad : "" }}', safe],
		['{{ "<i>" ~ bad }}', `&lt;i&gt;${safe}`],
		['{{ bad|upper }}', safe.replace('b title', 'B TITLE').replace('x', 'X')],
		['{% for one in [bad] %}{{ one }}{% endfor %}', safe],
		['{{ ("a\n" ~ bad)|nl2br }}', `a<br />\n${safe}`],
	]) assert.equal(renderSource(source, { bad }), expected, source);
	const script = renderSource(`{{ bad|e('js') }}|{{ bad|e('html')|e('js') }}`, { bad });
	assert.doesNotMatch(script, /[<>"'&]/);
});

test('les adresses séparent leurs champs des deux façons', () => {
	const input = Input.query('gfx=0%2C1;gender=1&r=5;flag');
	assert.deepEqual(['gfx', 'gender', 'r', 'flag'].map(name => input.text(name)), ['0,1', '1', '5', '']);
	assert.ok(input.has('flag') && !input.has('other'));
	assert.equal(Input.query(undefined).text('a'), '');
	assert.deepEqual(new Input('id=1|x|3|-2|07').integers('id'), [1, 3]);
	assert.deepEqual(['1e3', '-1', '1.5', '99999999999', ' 1'].map(id => new Input(new URLSearchParams({ id }).toString()).integer('id')), [0, 0, 0, 0, 0]);
});
test('recherche dans les forums', () => {
	assert.deepEqual(parseSearch('Café +"deux mots" -Non a'), { any: ['café'], all: ['deux mots'], none: ['non'] });
});
test("l'heure de Paris change en mars et en octobre", () => {
	assert.equal(toIso(fromLocal(2026, 3, 29, 1, 59)), '2026-03-29T01:59:00+01:00');
	assert.equal(toIso(fromLocal(2026, 3, 29, 3)), '2026-03-29T03:00:00+02:00');
	assert.equal(fromLocal(2026, 10, 26) - fromLocal(2026, 10, 25), 25 * 3_600_000);
	assert.equal(dayOf(Date.parse('2026-01-10T23:30:00Z')), '2026-01-11');
});

test("un avatar n'a que les choix de l'éditeur", () => {
	for (const gfx of [
		'0,0,0,0,0,0,0,0,2,0,0,0,3,0,3,6,6,0', '0,0,10,2,17,6,14,10,8,4,4,14,14,8,5,14,14,14', '29,0,7,3,8,6,14,10,8,4,4,14,14,8,5,14,14,14',
	]) assert.ok(isAvatar(gfx), gfx);
	for (const gfx of [
		'', '0,0,0', '99,0,0,0,0,0,0,0,2,0,0,0,3,0,3,6,6,0', '-1,0,0,0,0,0,0,0,2,0,0,0,3,0,3,6,6,0', '0,0,0,0,0,0,0,0,2,0,0,0,3,0,3,6,6,");alert(1)//',
	]) assert.ok(!isAvatar(gfx), gfx);
});
test("une salle est relue telle qu'elle est écrite", () => {
	const objects = [
		{ _dbid: 0, _x: 63, _y: 64, _fl: 3, _id: 70_000 },
		{ _dbid: 12, _id: 2, _uname: 'Zoé & co', _none: null, _x: -5 },
	];
	assert.deepEqual(decodeRoom(encodeRoom(objects)), objects);
	assert.deepEqual(decodeRoom(encodeRoom([])), []);
	// La fin d'un texte est une somme de contrôle.
	for (const text of ['', '<b>', 'abcdef']) assert.throws(() => decodeRoom(text), InvalidRoomError, text);
});

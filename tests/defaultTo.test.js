import test from 'node:test';
import assert from 'node:assert/strict';
import defaultTo from '../src/defaultTo.js';

test('defaultTo returns original value when it is defined', () => {
  assert.equal(defaultTo(5, 10), 5);
  assert.equal(defaultTo(false, true), false);
  assert.equal(defaultTo('', 'fallback'), '');
});

test('defaultTo falls back for null and undefined', () => {
  assert.equal(defaultTo(null, 'fallback'), 'fallback');
  assert.equal(defaultTo(undefined, 'fallback'), 'fallback');
});

test('defaultTo currently returns NaN instead of the default value', () => {
  assert.ok(Number.isNaN(defaultTo(Number.NaN, 10)));
});

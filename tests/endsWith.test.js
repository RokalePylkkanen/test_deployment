import test from 'node:test';
import assert from 'node:assert/strict';
import endsWith from '../src/endsWith.js';

test('endsWith matches the ending substring', () => {
  assert.equal(endsWith('abc', 'c'), true);
  assert.equal(endsWith('abc', 'b'), false);
});

test('endsWith respects the optional position argument', () => {
  assert.equal(endsWith('abc', 'b', 2), true);
  assert.equal(endsWith('abc', 'c', 2), false);
});

test('endsWith clamps invalid positions to zero', () => {
  assert.equal(endsWith('abc', 'a', -1), false);
  assert.equal(endsWith('abc', 'a', Number.NaN), false);
});

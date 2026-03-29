import test from 'node:test';
import assert from 'node:assert/strict';
import drop from '../src/drop.js';

test('drop removes one item by default', () => {
  assert.deepStrictEqual(drop([1, 2, 3]), [2, 3]);
});

test('drop removes the requested number of items', () => {
  assert.deepStrictEqual(drop([1, 2, 3], 2), [3]);
  assert.deepStrictEqual(drop([1, 2, 3], 5), []);
});

test('drop treats negative count as zero', () => {
  assert.deepStrictEqual(drop([1, 2, 3], -2), [1, 2, 3]);
});

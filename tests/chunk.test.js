import test from 'node:test';
import assert from 'node:assert';
import chunk from '../src/chunk.js';

test.skip('chunk splits an array into groups of the requested size', () => {
  assert.deepStrictEqual(
    chunk(['a', 'b', 'c', 'd'], 2),
    [['a', 'b'], ['c', 'd']]
  );
});

test.skip('chunk leaves a smaller final chunk when array length is not divisible by size', () => {
  assert.deepStrictEqual(
    chunk(['a', 'b', 'c', 'd'], 3),
    [['a', 'b', 'c'], ['d']]
  );
});

test('chunk returns empty array for null input or size less than one', () => {
  assert.deepStrictEqual(chunk(null, 2), []);
  assert.deepStrictEqual(chunk(['a', 'b'], 0), []);
});
import test from 'node:test';
import assert from 'node:assert/strict';
import eq from '../src/eq.js';

test('eq returns true for the same primitive values', () => {
  assert.equal(eq('a', 'a'), true);
  assert.equal(eq(1, 1), true);
});

test('eq returns false for different object references with same contents', () => {
  assert.equal(eq({ a: 1 }, { a: 1 }), false);
});

test('eq treats NaN as equal to NaN', () => {
  assert.equal(eq(Number.NaN, Number.NaN), true);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import castArray from '../src/castArray.js';

test('castArray returns the original array reference when input is already an array', () => {
  const input = [1, 2, 3];
  assert.strictEqual(castArray(input), input);
});

test('castArray wraps non-array values into an array', () => {
  assert.deepStrictEqual(castArray('abc'), ['abc']);
  assert.deepStrictEqual(castArray({ a: 1 }), [{ a: 1 }]);
});

test('castArray with no arguments returns array containing undefined in this implementation', () => {
  assert.deepStrictEqual(castArray(), [undefined]);
});

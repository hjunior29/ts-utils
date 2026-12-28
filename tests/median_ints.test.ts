import assert from 'node:assert/strict';
import test from 'node:test';
import { medianInts } from '../src/median_ints.js';

test('medianInts calculates median for odd length array', () => {
  const input = [3, 1, 2];
  const result = medianInts(input);
  assert.strictEqual(result, 2);
  assert.deepStrictEqual(input, [3, 1, 2]);
});

test('medianInts calculates median for even length array', () => {
  const input = [1, 2, 3, 4];
  const result = medianInts(input);
  assert.strictEqual(result, 2.5);
  assert.deepStrictEqual(input, [1, 2, 3, 4]);
});

test('medianInts handles single element array', () => {
  const result = medianInts([42]);
  assert.strictEqual(result, 42);
});

test('medianInts rejects empty array', () => {
  assert.throws(() => {
    medianInts([]);
  }, /Input array cannot be empty/);
});

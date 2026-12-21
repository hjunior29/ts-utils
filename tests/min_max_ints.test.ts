import assert from 'node:assert/strict';
import test from 'node:test';
import { minMaxInts } from '../src/min_max_ints';

test('minMaxInts with normal positive integers', () => {
  const result = minMaxInts([5, 2, 9, 1, 7]);
  assert.deepEqual(result, { min: 1, max: 9 });
});

test('minMaxInts with negative and positive integers', () => {
  const result = minMaxInts([-3, 10, 0, -15, 8]);
  assert.deepEqual(result, { min: -15, max: 10 });
});

test('minMaxInts with single element', () => {
  const result = minMaxInts([42]);
  assert.deepEqual(result, { min: 42, max: 42 });
});

test('minMaxInts with duplicate values', () => {
  const result = minMaxInts([7, 2, 7, 9, 2, 9]);
  assert.deepEqual(result, { min: 2, max: 9 });
});

test('minMaxInts rejects empty array', () => {
  assert.throws(() => {
    minMaxInts([]);
  }, /Error/);
});

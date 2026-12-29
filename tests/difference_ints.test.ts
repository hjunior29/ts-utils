import assert from 'node:assert/strict';
import test from 'node:test';
import { differenceInts } from '../src/difference_ints';

test('differenceInts basic usage', () => {
  const first = [1, 2, 2, 3, 4, 5];
  const second = [2, 4, 6];
  const actual = differenceInts(first, second);
  assert.deepEqual(actual, [1, 3, 5]);
});
test('differenceInts with empty first sequence', () => {
  const first: number[] = [];
  const second = [1, 2, 3];
  const actual = differenceInts(first, second);
  assert.deepEqual(actual, []);
});
test('differenceInts with empty second sequence', () => {
  const first = [1, 2, 3];
  const second: number[] = [];
  const actual = differenceInts(first, second);
  assert.deepEqual(actual, [1, 2, 3]);
});
test('differenceInts with no overlap', () => {
  const first = [1, 2];
  const second = [3, 4];
  const actual = differenceInts(first, second);
  assert.deepEqual(actual, [1, 2]);
});
test('differenceInts with complete overlap', () => {
  const first = [1, 2, 1];
  const second = [1, 2];
  const actual = differenceInts(first, second);
  assert.deepEqual(actual, []);
});

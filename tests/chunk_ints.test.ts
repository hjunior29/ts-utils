import assert from 'node:assert/strict';
import test from 'node:test';
import { chunkInts } from '../src/chunk_ints.js';

test('chunkInts splits sequence evenly', () => {
  const input = [1, 2, 3, 4, 5, 6];
  const result = chunkInts(input, 2);
  assert.deepEqual(result, [
    [1, 2],
    [3, 4],
    [5, 6],
  ]);
});

test('chunkInts handles uneven chunks', () => {
  const input = [1, 2, 3, 4, 5];
  const result = chunkInts(input, 2);
  assert.deepEqual(result, [[1, 2], [3, 4], [5]]);
});

test('chunkInts handles empty sequence', () => {
  const input: number[] = [];
  const result = chunkInts(input, 3);
  assert.deepEqual(result, []);
});

test('chunkInts rejects nonpositive size', () => {
  assert.throws(() => {
    chunkInts([1, 2, 3], 0);
  }, /Error/);
  assert.throws(() => {
    chunkInts([1, 2, 3], -1);
  }, /Error/);
});

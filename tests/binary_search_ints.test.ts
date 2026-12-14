import assert from 'node:assert/strict';
import test from 'node:test';
import { binarySearchInts } from '../src/binary_search_ints';

test('binarySearchInts finds first occurrence in sorted array with duplicates', () => {
  assert.equal(binarySearchInts([1, 2, 2, 2, 3], 2), 1);
});
test('binarySearchInts returns index when target is present once', () => {
  assert.equal(binarySearchInts([10, 20, 30, 40], 30), 2);
});
test('binarySearchInts returns -1 when target is missing', () => {
  assert.equal(binarySearchInts([1, 3, 5, 7], 4), -1);
});
test('binarySearchInts handles empty array', () => {
  assert.equal(binarySearchInts([], 5), -1);
});
test('binarySearchInts handles single element array match and miss', () => {
  assert.equal(binarySearchInts([42], 42), 0);
  assert.equal(binarySearchInts([42], 7), -1);
});

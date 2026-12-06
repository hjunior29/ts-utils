import assert from 'node:assert/strict';
import test from 'node:test';
import { levenshteinDistance } from '../src/levenshtein_distance';

test('levenshteinDistance computes distance for identical strings', () => {
  assert.equal(levenshteinDistance('abc', 'abc'), 0);
  assert.equal(levenshteinDistance('', ''), 0);
});

test('levenshteinDistance computes distance when one string is empty', () => {
  assert.equal(levenshteinDistance('', 'abc'), 3);
  assert.equal(levenshteinDistance('abc', ''), 3);
});

test('levenshteinDistance computes distance for single-character edits', () => {
  assert.equal(levenshteinDistance('cat', 'bat'), 1);
  assert.equal(levenshteinDistance('cat', 'cats'), 1);
  assert.equal(levenshteinDistance('cats', 'cat'), 1);
});

test('levenshteinDistance computes distance for complex changes', () => {
  assert.equal(levenshteinDistance('kitten', 'sitting'), 3);
  assert.equal(levenshteinDistance('saturday', 'sunday'), 3);
});

test('levenshteinDistance handles Unicode code points correctly', () => {
  assert.equal(levenshteinDistance('café', 'caffe'), 2);
  assert.equal(levenshteinDistance('🚀🌍', '🌍'), 1);
});

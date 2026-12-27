import assert from 'node:assert/strict';
import test from 'node:test';
import { firstNonBlank } from '../src/first_non_blank.js';

test('returns null for empty iterable', () => {
  const result = firstNonBlank([]);
  assert.equal(result, null);
});

test('returns null when all elements are blank or empty', () => {
  const result = firstNonBlank(['', '   ', '\t\n']);
  assert.equal(result, null);
});

test('returns the first non-blank string skipping leading blanks', () => {
  const result = firstNonBlank(['', '   ', 'hello', 'world']);
  assert.equal(result, 'hello');
});

test('returns the first element if it is already non-blank', () => {
  const result = firstNonBlank(['first', '   ', 'second']);
  assert.equal(result, 'first');
});

test('handles strings with mixed whitespace and text correctly', () => {
  const result = firstNonBlank(['\t', '   \n  ', '  target  ']);
  assert.equal(result, '  target  ');
});

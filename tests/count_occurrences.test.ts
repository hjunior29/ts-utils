import assert from 'node:assert/strict';
import test from 'node:test';
import { countOccurrences } from '../src/count_occurrences';

test('countOccurrences counts non-overlapping occurrences correctly', () => {
  assert.equal(countOccurrences('hello hello hello', 'hello'), 3);
  assert.equal(countOccurrences('aaaaa', 'aa'), 2);
  assert.equal(countOccurrences('abc', 'd'), 0);
});
test('countOccurrences handles empty needle as zero', () => {
  assert.equal(countOccurrences('hello', ''), 0);
  assert.equal(countOccurrences('', ''), 0);
});
test('countOccurrences handles empty text with non-empty needle', () => {
  assert.equal(countOccurrences('', 'test'), 0);
});
test('countOccurrences handles exact matches and case sensitivity', () => {
  assert.equal(countOccurrences('Hello hello HELLO', 'hello'), 1);
  assert.equal(countOccurrences('test', 'test'), 1);
});

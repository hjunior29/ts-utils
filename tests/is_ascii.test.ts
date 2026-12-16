import assert from 'node:assert/strict';
import test from 'node:test';
import { isAscii } from '../src/is_ascii';

test('empty string is ascii', () => {
  assert.equal(isAscii(''), true);
});
test('standard ascii string', () => {
  assert.equal(isAscii('Hello, World!'), true);
});
test('string with non-ascii characters', () => {
  assert.equal(isAscii('Hello, © World!'), false);
});

import assert from 'node:assert/strict';
import test from 'node:test';
import { rotateString } from '../src/rotate_string';

test('rotateString rotates basic string by offset less than length', () => {
  const result = rotateString('hello', 2);
  assert.equal(result, 'llohe');
});

test('rotateString rotates string by offset greater than length', () => {
  const result = rotateString('abc', 4);
  assert.equal(result, 'bca');
});

test('rotateString handles zero offset', () => {
  const result = rotateString('abcde', 0);
  assert.equal(result, 'abcde');
});

test('rotateString handles offset equal to length', () => {
  const result = rotateString('abcde', 5);
  assert.equal(result, 'abcde');
});

test('rotateString handles empty string', () => {
  const result = rotateString('', 3);
  assert.equal(result, '');
});

test('rotateString handles surrogate pairs correctly as code points', () => {
  const result = rotateString('🌟🚀✨', 1);
  assert.equal(result, '🚀✨🌟');
});

test('rotateString throws on negative offset', () => {
  assert.throws(() => {
    rotateString('abc', -1);
  }, RangeError);
});

test('rotateString throws on non-integer offset', () => {
  assert.throws(() => {
    rotateString('abc', 1.5);
  }, RangeError);
});

test('rotateString throws on non-string input', () => {
  assert.throws(() => {
    rotateString(123 as unknown as string, 1);
  }, TypeError);
});

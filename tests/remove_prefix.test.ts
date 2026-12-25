import assert from 'node:assert/strict';
import test from 'node:test';
import { removePrefix } from '../src/remove_prefix.js';

test('removePrefix removes prefix when present', () => {
  assert.strictEqual(removePrefix('foobar', 'foo'), 'bar');
});

test('removePrefix does not remove prefix when absent', () => {
  assert.strictEqual(removePrefix('barfoo', 'foo'), 'barfoo');
});

test('removePrefix handles empty string values', () => {
  assert.strictEqual(removePrefix('', 'foo'), '');
});

test('removePrefix handles empty prefix', () => {
  assert.strictEqual(removePrefix('foobar', ''), 'foobar');
});

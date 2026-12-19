import assert from 'node:assert/strict';
import test from 'node:test';
import { normalizeWhitespace } from '../src/normalize_whitespace';

test('normalizeWhitespace trims leading and trailing whitespace', () => {
  assert.equal(normalizeWhitespace('   hello world   '), 'hello world');
});

test('normalizeWhitespace collapses consecutive whitespace', () => {
  assert.equal(normalizeWhitespace('hello    world'), 'hello world');
  assert.equal(normalizeWhitespace('hello\t\nworld'), 'hello world');
});

test('normalizeWhitespace handles empty strings and whitespace-only strings', () => {
  assert.equal(normalizeWhitespace(''), '');
  assert.equal(normalizeWhitespace('   \t\n   '), '');
});

test('normalizeWhitespace handles already normalized strings', () => {
  assert.equal(normalizeWhitespace('hello world'), 'hello world');
});

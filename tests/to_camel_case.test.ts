import assert from 'node:assert/strict';
import test from 'node:test';
import { toCamelCase } from '../src/to_camel_case';

test('toCamelCase converts simple underscore words', () => {
  assert.strictEqual(toCamelCase('hello_world'), 'helloWorld');
  assert.strictEqual(toCamelCase('foo_bar_baz'), 'fooBarBaz');
});

test('toCamelCase handles single words and casing', () => {
  assert.strictEqual(toCamelCase('hello'), 'hello');
  assert.strictEqual(toCamelCase('HELLO_WORLD'), 'helloWorld');
  assert.strictEqual(toCamelCase('Foo_bAR'), 'fooBar');
});

test('toCamelCase ignores empty segments', () => {
  assert.strictEqual(toCamelCase('__hello___world__'), 'helloWorld');
  assert.strictEqual(toCamelCase('_'), '');
  assert.strictEqual(toCamelCase(''), '');
});

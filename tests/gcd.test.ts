import assert from 'node:assert/strict';
import test from 'node:test';
import { gcd } from '../src/gcd';

test('gcd computes greatest common divisor of standard values', () => {
  assert.equal(gcd(54, 24), 6);
  assert.equal(gcd(48, 18), 6);
});
test('gcd handles zeros according to specification', () => {
  assert.equal(gcd(0, 0), 0);
  assert.equal(gcd(0, 5), 5);
  assert.equal(gcd(7, 0), 7);
});
test('gcd handles prime and coprime numbers', () => {
  assert.equal(gcd(17, 13), 1);
  assert.equal(gcd(101, 10), 1);
});
test('gcd rejects negative numbers and non-integers', () => {
  assert.throws(() => gcd(-1, 5), /nonnegative integers/);
  assert.throws(() => gcd(5, -2), /nonnegative integers/);
  assert.throws(() => gcd(2.5, 4), /nonnegative integers/);
});

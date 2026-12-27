import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateTip, calculateTotal, splitTotal } from '../src/tip.js';

test('calculates a percentage of the bill', () => {
  assert.equal(calculateTip(200, 15), 30);
});

test('rounds to two decimals', () => {
  assert.equal(calculateTip(33.33, 10), 3.33);
});

test('adds the tip to the bill', () => {
  assert.equal(calculateTotal(200, 15), 230);
});

test('rounds the total to two decimals', () => {
  assert.equal(calculateTotal(1.1, 200), 3.3);
});

test('guests pay a whole number and the host covers the rest', () => {
  assert.deepEqual(splitTotal(100, 3), { host: 34, guest: 33 });
  assert.deepEqual(splitTotal(100.1, 3), { host: 34.1, guest: 33 });
});

test('guests are rounded down so they never pay more than the host', () => {
  assert.deepEqual(splitTotal(230, 4), { host: 59, guest: 57 });
  assert.deepEqual(splitTotal(15, 10), { host: 6, guest: 1 });
  assert.deepEqual(splitTotal(5, 10), { host: 5, guest: 0 });
});

test('one person pays the exact total', () => {
  assert.equal(splitTotal(99.99, 1).host, 99.99);
});

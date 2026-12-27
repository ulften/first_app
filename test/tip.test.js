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

test('guests pay a whole number and the host covers a shortfall', () => {
  assert.deepEqual(splitTotal(100, 3), { host: 34, guest: 33 });
  assert.deepEqual(splitTotal(100.1, 3), { host: 34.1, guest: 33 });
});

test('the host pays less when guests are rounded up', () => {
  assert.deepEqual(splitTotal(230, 4), { host: 56, guest: 58 });
});

test('one person pays the exact total', () => {
  assert.equal(splitTotal(99.99, 1).host, 99.99);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateTip, calculateTotal } from '../src/tip.js';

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

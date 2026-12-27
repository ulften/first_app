import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateTip } from '../src/tip.js';

test('calculates a percentage of the bill', () => {
  assert.equal(calculateTip(200, 15), 30);
});

test('rounds to two decimals', () => {
  assert.equal(calculateTip(33.33, 10), 3.33);
});

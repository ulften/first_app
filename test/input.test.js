import test from 'node:test';
import assert from 'node:assert/strict';
import { checkSplit, checkTotal, parseBill, parsePeople, parsePercent } from '../src/input.js';

const NOT_NUMBERS = ['abc', '', ' ', '12abc', '12,50', '1e3', '0x10', 'NaN', 'Infinity', '9'.repeat(400)];

test('bill accepts numbers above 0', () => {
  assert.equal(parseBill('0.01'), 0.01);
  assert.equal(parseBill('200'), 200);
});

test('bill rejects 0 and below', () => {
  for (const text of ['0', '-0.01', '-50']) {
    assert.throws(() => parseBill(text), /Bill must be greater than 0/, text);
  }
});

test('tip percent accepts 0 and above', () => {
  assert.equal(parsePercent('0'), 0);
  assert.equal(parsePercent('12.5'), 12.5);
});

test('tip percent rejects numbers below 0', () => {
  for (const text of ['-0.01', '-10']) {
    assert.throws(() => parsePercent(text), /Tip percent must be 0 or more/, text);
  }
});

test('bill and tip percent reject anything that is not a plain number', () => {
  for (const text of NOT_NUMBERS) {
    assert.throws(() => parseBill(text), /Bill must be a number/, text);
    assert.throws(() => parsePercent(text), /Tip percent must be a number/, text);
  }
});

test('total must be at least 0.50', () => {
  assert.doesNotThrow(() => checkTotal(0.5));
  assert.throws(() => checkTotal(0.49), /Total is too small: 0.49/);
});

test('people accepts whole numbers from 1 to 10', () => {
  assert.equal(parsePeople('1'), 1);
  assert.equal(parsePeople('10'), 10);
});

test('people rejects everything else', () => {
  for (const text of ['0', '11', '-2', '2.5', 'abc', '']) {
    assert.throws(() => parsePeople(text), /People must be a whole number from 1 to 10/, text);
  }
});

test('a split is rejected when the host would pay less than 0', () => {
  assert.doesNotThrow(() => checkSplit({ host: 0, guest: 1 }));
  assert.throws(() => checkSplit({ host: -3, guest: 2 }), /too small to split/);
});

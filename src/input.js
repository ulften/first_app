const DECIMAL_NUMBER = /^-?\d*\.?\d+$/;
const MIN_TOTAL = 0.5;
const MAX_PEOPLE = 10;

function parseNumber(name, text) {
  const value = Number(text);
  if (!DECIMAL_NUMBER.test(text) || !Number.isFinite(value)) {
    throw new Error(`${name} must be a number such as 12.50, got "${text}"`);
  }
  return value;
}

export function parseBill(text) {
  const bill = parseNumber('Bill', text);
  if (bill <= 0) {
    throw new Error(`Bill must be greater than 0, got "${text}"`);
  }
  return bill;
}

export function parsePercent(text) {
  const percent = parseNumber('Tip percent', text);
  if (percent < 0) {
    throw new Error(`Tip percent must be 0 or more, got "${text}"`);
  }
  return percent;
}

export function checkTotal(total) {
  if (total < MIN_TOTAL) {
    throw new Error(`Total is too small: ${total.toFixed(2)}, the minimum is ${MIN_TOTAL.toFixed(2)}`);
  }
}

export function parsePeople(text) {
  const people = Number(text);
  if (!/^\d+$/.test(text) || people < 1 || people > MAX_PEOPLE) {
    throw new Error(`People must be a whole number from 1 to ${MAX_PEOPLE}, got "${text}"`);
  }
  return people;
}

export function checkSplit({ host }) {
  if (host < 0) {
    throw new Error('Total is too small to split between this many people');
  }
}

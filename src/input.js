const DECIMAL_NUMBER = /^-?\d*\.?\d+$/;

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

export function calculateTip(bill, percent) {
  return Math.round(bill * percent) / 100;
}

export function calculateTotal(bill, percent) {
  return Math.round((bill + calculateTip(bill, percent)) * 100) / 100;
}

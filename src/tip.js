export function calculateTip(bill, percent) {
  return Math.round(bill * percent) / 100;
}

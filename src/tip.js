export function calculateTip(bill, percent) {
  return Math.round(bill * percent) / 100;
}

export function calculateTotal(bill, percent) {
  return Math.round((bill + calculateTip(bill, percent)) * 100) / 100;
}

export function splitTotal(total, people) {
  const guest = Math.floor(total / people);
  const host = Math.round((total - guest * (people - 1)) * 100) / 100;
  return { host, guest };
}

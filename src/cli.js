import { calculateTip, calculateTotal } from './tip.js';

const [billArg, percentArg = '15'] = process.argv.slice(2);

if (billArg === undefined) {
  console.error('Usage: npm start -- <bill> [percent]');
  process.exit(1);
}

const bill = Number(billArg);
const percent = Number(percentArg);

const tip = calculateTip(bill, percent);
const total = calculateTotal(bill, percent);
console.log(`Tip: ${tip.toFixed(2)}`);
console.log(`Total: ${total.toFixed(2)}`);

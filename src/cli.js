import { calculateTip, calculateTotal } from './tip.js';

const [bill, percent = '15'] = process.argv.slice(2);

if (bill === undefined) {
  console.error('Usage: npm start -- <bill> [percent]');
  process.exit(1);
}

const tip = calculateTip(Number(bill), Number(percent));
const total = calculateTotal(Number(bill), Number(percent));
console.log(`Tip: ${tip.toFixed(2)}`);
console.log(`Total: ${total.toFixed(2)}`);

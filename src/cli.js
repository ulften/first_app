import { parseBill, parsePercent } from './input.js';
import { calculateTip, calculateTotal } from './tip.js';

const [billArg, percentArg = '15'] = process.argv.slice(2);

function exitWithError(message) {
  console.error(message);
  process.exit(-1);
}

if (billArg === undefined) {
  exitWithError('Usage: npm start -- <bill> [percent]');
}

let bill;
let percent;
try {
  bill = parseBill(billArg);
  percent = parsePercent(percentArg);
} catch (error) {
  exitWithError(`Error: ${error.message}`);
}

const tip = calculateTip(bill, percent);
const total = calculateTotal(bill, percent);
console.log(`Tip: ${tip.toFixed(2)}`);
console.log(`Total: ${total.toFixed(2)}`);

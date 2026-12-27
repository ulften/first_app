import { checkTotal, parseBill, parsePercent } from './input.js';
import { calculateTip, calculateTotal } from './tip.js';

const [billArg, percentArg = '15'] = process.argv.slice(2);

function exitWithError(message) {
  console.error(message);
  process.exit(1);
}

if (billArg === undefined) {
  exitWithError('Usage: npm start -- <bill> [percent]');
}

try {
  const bill = parseBill(billArg);
  const percent = parsePercent(percentArg);
  const tip = calculateTip(bill, percent);
  const total = calculateTotal(bill, percent);
  checkTotal(total);
  console.log(`Tip: ${tip.toFixed(2)}`);
  console.log(`Total: ${total.toFixed(2)}`);
} catch (error) {
  exitWithError(`Error: ${error.message}`);
}

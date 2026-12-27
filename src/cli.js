import { checkSplit, checkTotal, parseBill, parsePeople, parsePercent } from './input.js';
import { calculateTip, calculateTotal, splitTotal } from './tip.js';

const [billArg, percentArg = '15', peopleArg = '1'] = process.argv.slice(2);

function exitWithError(message) {
  console.error(message);
  process.exit(1);
}

if (billArg === undefined) {
  exitWithError('Usage: npm start -- <bill> [percent] [people]');
}

try {
  const bill = parseBill(billArg);
  const percent = parsePercent(percentArg);
  const people = parsePeople(peopleArg);
  const tip = calculateTip(bill, percent);
  const total = calculateTotal(bill, percent);
  checkTotal(total);
  const split = splitTotal(total, people);
  checkSplit(split);
  console.log(`Tip: ${tip.toFixed(2)}`);
  console.log(`Total: ${total.toFixed(2)}`);
  if (people > 1) {
    console.log(`Host pays: ${split.host.toFixed(2)}`);
    console.log(`Each guest pays: ${split.guest.toFixed(2)}`);
  }
} catch (error) {
  exitWithError(`Error: ${error.message}`);
}

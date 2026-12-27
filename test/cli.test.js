import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const CLI = fileURLToPath(new URL('../src/cli.js', import.meta.url));

function run(...args) {
  return spawnSync(process.execPath, [CLI, ...args], { encoding: 'utf8' });
}

test('prints the tip and total for valid input', () => {
  const result = run('200', '0');
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Tip: 0.00\nTotal: 200.00\n');
});

test('invalid input prints only an error and exits with 1', () => {
  for (const args of [[], ['abc'], ['0'], ['200', 'abc'], ['200', '-10'], ['0.49', '0'], ['200', '15', '11'], ['15', '0', '10']]) {
    const result = run(...args);
    assert.equal(result.status, 1);
    assert.equal(result.stdout, '');
    assert.match(result.stderr, /^(Error|Usage): .+\n$/);
  }
});

test('prints what the host and each guest pay when splitting', () => {
  const result = run('200', '15', '4');
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Tip: 30.00\nTotal: 230.00\nHost pays: 56.00\nEach guest pays: 58.00\n');
});

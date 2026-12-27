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

test('invalid input prints only an error and exits with -1', () => {
  for (const args of [[], ['abc'], ['0'], ['200', 'abc'], ['200', '-10']]) {
    const result = run(...args);
    // The operating system reports exit code -1 as 255.
    assert.equal(result.status, 255);
    assert.equal(result.stdout, '');
    assert.match(result.stderr, /^(Error|Usage): .+\n$/);
  }
});

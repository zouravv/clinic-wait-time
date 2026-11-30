/**
 * Clinic Wait Time Checker — Edge Case Tests
 * Run: node test.js
 *
 * Tests the core logic functions extracted from index.html.
 * Built as part of the AI Fluency for Builders course (4D Framework, Lesson 8 — Diligence).
 */

const STALE_MS   = 2 * 60 * 60 * 1000; // 2 hours
const OPEN_HOUR  = 8;
const CLOSE_HOUR = 18;
const OPEN_DAYS  = [1, 2, 3, 4, 5]; // Mon–Fri

function isOpen(date) {
  return OPEN_DAYS.includes(date.getDay())
    && date.getHours() >= OPEN_HOUR
    && date.getHours() < CLOSE_HOUR;
}

function urgencyFor(mins) {
  if (mins < 20) return { cls: 'low',  label: 'Short wait'    };
  if (mins < 46) return { cls: 'mid',  label: 'Moderate wait' };
  return               { cls: 'high', label: 'Long wait'     };
}

function isStale(timestamp) {
  return (Date.now() - timestamp) >= STALE_MS;
}

function validateInput(val) {
  const n = parseInt(val);
  return !(val === '' || isNaN(n) || n < 0 || n > 300);
}

// ── Test runner ───────────────────────────────────────────────
let pass = 0, fail = 0;

function test(name, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(`  ${ok ? '✅' : '❌'} ${name}`);
  if (!ok) console.log(`       got: ${JSON.stringify(actual)}, expected: ${JSON.stringify(expected)}`);
  ok ? pass++ : fail++;
}

// ── isOpen() ──────────────────────────────────────────────────
console.log('\n=== isOpen() ===');
test('Monday 9am is open',          isOpen(new Date('2026-12-07T09:00:00')), true);
test('Monday 7:59am is closed',     isOpen(new Date('2026-12-07T07:59:00')), false);
test('Monday 6:00pm is closed',     isOpen(new Date('2026-12-07T18:00:00')), false);
test('Monday 5:59pm is open',       isOpen(new Date('2026-12-07T17:59:00')), true);
test('Saturday 10am is closed',     isOpen(new Date('2026-12-05T10:00:00')), false);
test('Sunday 10am is closed',       isOpen(new Date('2026-12-06T10:00:00')), false);
test('Friday 5:59pm is open',       isOpen(new Date('2026-12-04T17:59:00')), true);

// ── urgencyFor() ──────────────────────────────────────────────
console.log('\n=== urgencyFor() ===');
test('0 min → short wait',          urgencyFor(0).cls,   'low');
test('19 min → short wait',         urgencyFor(19).cls,  'low');
test('20 min → moderate wait',      urgencyFor(20).cls,  'mid');
test('45 min → moderate wait',      urgencyFor(45).cls,  'mid');
test('46 min → long wait',          urgencyFor(46).cls,  'high');
test('300 min → long wait',         urgencyFor(300).cls, 'high');

// ── isStale() ─────────────────────────────────────────────────
console.log('\n=== isStale() ===');
test('30-min-old data is fresh',    isStale(Date.now() - 30 * 60 * 1000),    false);
test('3-hr-old data is stale',      isStale(Date.now() - 3 * 60 * 60 * 1000), true);
test('Exactly 2-hr data is stale',  isStale(Date.now() - STALE_MS),           true);

// ── validateInput() ───────────────────────────────────────────
console.log('\n=== validateInput() ===');
test('0 is valid',                  validateInput('0'),    true);
test('25 is valid',                 validateInput('25'),   true);
test('300 is valid',                validateInput('300'),  true);
test('Empty string is invalid',     validateInput(''),     false);
test('-1 is invalid',               validateInput('-1'),   false);
test('301 is invalid',              validateInput('301'),  false);
test('Text is invalid',             validateInput('abc'),  false);

// ── Results ───────────────────────────────────────────────────
console.log(`\n${'─'.repeat(40)}`);
console.log(`  Passed: ${pass}  Failed: ${fail}  Total: ${pass + fail}`);
if (fail === 0) {
  console.log('  🎉 All tests passed!\n');
  process.exit(0);
} else {
  console.log(`  ⚠️  ${fail} test(s) failed\n`);
  process.exit(1);
}

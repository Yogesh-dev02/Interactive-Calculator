"use strict";
const assert = require("node:assert/strict");
const { evaluateExpression: evaluate, createCalculator } = require("./script.js");

const cases = [
  ["2+3", 5], ["9-12", -3], ["6*7", 42], ["8/2", 4],
  ["0.1+0.2", 0.3], ["2+3*4", 14], ["-3*2", -6],
  ["5*-2", -10], [".5+1.25", 1.75], ["1e-7*2", 2e-7]
];
for (const [expression, result] of cases) assert.equal(evaluate(expression), result);
for (const invalid of ["4/0", "2+", "2..4", "hello", ""]) assert.throws(() => evaluate(invalid));

const c = createCalculator();
for (const key of ["2", "+", "3", "*", "4", "="]) c.press(key);
assert.equal(c.snapshot().expression, "14");
c.press("*"); c.press("2"); c.press("=");
assert.equal(c.snapshot().expression, "28");
c.press("7"); assert.equal(c.snapshot().expression, "7");
c.press("Backspace"); assert.equal(c.snapshot().expression, "");
c.press("."); c.press("."); c.press("5");
assert.equal(c.snapshot().expression, "0.5");
c.press("AC"); assert.equal(c.snapshot().expression, "");
c.press("4"); c.press("/"); c.press("0"); c.press("=");
assert.equal(c.snapshot().message, "Cannot divide by zero.");

// Repair an expression after a failed calculation without clearing it.
assert.equal(c.snapshot().evaluated, false);
assert.equal(c.press("Backspace").message, "");
assert.equal(c.press("2").expression, "4/2");
assert.deepEqual(c.press("="), {
  expression: "2", previous: "4/2 =", message: "", evaluated: true
});

// A decimal starts a fresh calculation after a result.
assert.equal(c.press(".").expression, "0.");
assert.equal(c.snapshot().previous, "");

// Replacing an operator and entering a negative factor use different paths.
function enter(keys) {
  const calculator = createCalculator();
  for (const key of keys) calculator.press(key);
  return calculator.snapshot();
}
assert.equal(enter("8+*2=").expression, "16");
assert.equal(enter("8/-2=").expression, "-4");
assert.equal(enter("2+3==").expression, "5");
assert.throws(() => evaluate("1e308*10"), /out of range/);

// A leading decimal inserts two characters. Accept both or neither.
for (const operator of ["+", "-", "*", "/"]) {
  const fits = "1".repeat(77) + operator;
  const tooLong = "1".repeat(78) + operator;
  assert.equal(enter(fits + ".").expression, fits + "0.");
  assert.equal(enter(tooLong + ".").expression, tooLong);
  assert.equal(enter(tooLong + ".5").expression, tooLong + "5");
}
const digits = "1".repeat(79);
assert.equal(enter(digits + ".5").expression, digits + ".");

console.log("All calculator tests passed.");

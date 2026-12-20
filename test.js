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
console.log("All calculator tests passed.");

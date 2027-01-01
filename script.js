"use strict";

function evaluateExpression(expression) {
  // Recursive descent: multiplication and division bind before addition and subtraction.
  let cursor = 0;
  const source = expression.replace(/\s+/g, "");
  function number() {
    let sign = 1;
    while (source[cursor] === "+" || source[cursor] === "-") {
      if (source[cursor++] === "-") sign *= -1;
    }
    const match = source.slice(cursor).match(/^(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?/i);
    if (!match) throw new Error("Enter a complete calculation.");
    cursor += match[0].length;
    return sign * Number(match[0]);
  }
  function term() {
    let result = number();
    while (source[cursor] === "*" || source[cursor] === "/") {
      const operator = source[cursor++];
      const right = number();
      if (operator === "/" && right === 0) throw new Error("Cannot divide by zero.");
      result = operator === "*" ? result * right : result / right;
    }
    return result;
  }
  let result = term();
  while (source[cursor] === "+" || source[cursor] === "-") {
    const operator = source[cursor++];
    const right = term();
    result = operator === "+" ? result + right : result - right;
  }
  if (cursor !== source.length) throw new Error("Enter a valid calculation.");
  if (!Number.isFinite(result)) throw new Error("Result is out of range.");
  return Number(result.toPrecision(12));
}

function createCalculator() {
  const maxLength = 80;
  let expression = "", previous = "", message = "", evaluated = false;
  const snapshot = () => ({ expression, previous, message, evaluated });
  function press(key) {
    if (key === "AC") {
      expression = previous = message = "";
      evaluated = false;
    } else if (key === "Backspace") {
      expression = expression.slice(0, -1);
      message = "";
      evaluated = false;
    } else if (key === "=") {
      if (!expression) return snapshot();
      try {
        const result = evaluateExpression(expression);
        previous = expression + " =";
        expression = String(result);
        message = "";
        evaluated = true;
      } catch (error) {
        message = error.message;
        evaluated = false;
      }
    } else if (/^[0-9.]$/.test(key)) {
      if (evaluated) expression = previous = "";
      message = "";
      evaluated = false;
      let input = key;
      const trailingNumber = expression.match(/(?:^|[+*/-])(\d*\.?\d*)$/);
      if (key === ".") {
        if (trailingNumber?.[1].includes(".")) return snapshot();
        if (!expression || /[+*/-]$/.test(expression)) input = "0.";
      }
      if (expression.length + input.length <= maxLength) expression += input;
    } else if (/^[+*/-]$/.test(key)) {
      if (expression.length >= maxLength) return snapshot();
      message = "";
      evaluated = false;
      if (!expression) {
        if (key === "-") expression = "-";
      } else if (expression === "-") {
        if (key !== "-") expression = "";
      } else if (/[+*/-]$/.test(expression)) {
        if (key === "-" && /[+*/]$/.test(expression)) expression += key;
        else expression = expression.replace(/[+*/-]+$/, key);
      } else expression += key;
    }
    return snapshot();
  }
  return { press, snapshot };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { evaluateExpression, createCalculator };
}

if (typeof document !== "undefined") {
  const calculator = createCalculator();
  const display = document.getElementById("display");
  const previous = document.getElementById("previous");
  const message = document.getElementById("message");
  const format = value => value.replaceAll("*", "×").replaceAll("/", "÷").replaceAll("-", "−");
  function handle(key) {
    const state = calculator.press(key);
    display.textContent = format(state.expression) || "0";
    previous.textContent = format(state.previous) || "\u00a0";
    message.textContent = state.message;
  }
  document.getElementById("keys").addEventListener("click", event => {
    const button = event.target.closest("button[data-key]");
    if (button) handle(button.dataset.key);
  });
  document.addEventListener("keydown", event => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const key = ({ Enter: "=", Escape: "AC", Delete: "AC" })[event.key] || event.key;
    if (/^[0-9.+*/=-]$/.test(key) || key === "Backspace" || key === "AC") {
      event.preventDefault();
      handle(key);
    }
  });
}

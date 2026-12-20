# Interactive Web Calculator

A lightweight, responsive browser calculator built with HTML, CSS, and vanilla JavaScript.

> This repository is a rebuilt implementation of the Interactive Web Calculator listed in Yogesh Srivastava's portfolio. The original source files were not available, so this version implements the documented features afresh.

## Features

- Addition, subtraction, multiplication and division
- Decimal and negative-number arithmetic
- Operator precedence and division-by-zero handling
- Click/touch keypad and keyboard shortcuts
- Responsive layout; no dependencies or backend
- Explicit arithmetic parser instead of `eval()`

## Run locally

Download or clone the repository and open `index.html` in a modern browser. No installation or server is required.

Keyboard: numbers and arithmetic operators enter a calculation, Enter or = evaluates it, Backspace deletes the last character, and Escape or Delete clears it.

## Source files

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Calculator markup and accessible keypad |
| [style.css](style.css) | Responsive interface |
| [script.js](script.js) | Arithmetic parser, calculator state and browser event handling |
| [test.js](test.js) | Logic and calculator-state tests |

Run the tests with Node.js: `node test.js`.

Results use JavaScript numbers rounded to 12 significant digits for display; this is a general-purpose arithmetic calculator, not a precision financial tool.

[Portfolio](https://yogesh-dev02.github.io/Portfolio/)

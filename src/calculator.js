'use strict';

// Supported operations: addition (+), subtraction (-), multiplication (*), and division (/).

function assertFiniteOperands(left, right) {
  if (!Number.isFinite(left) || !Number.isFinite(right)) {
    throw new TypeError('Operands must be finite numbers.');
  }
}

function add(left, right) {
  assertFiniteOperands(left, right);
  return left + right;
}

function subtract(left, right) {
  assertFiniteOperands(left, right);
  return left - right;
}

function multiply(left, right) {
  assertFiniteOperands(left, right);
  return left * right;
}

function divide(left, right) {
  assertFiniteOperands(left, right);
  if (right === 0) {
    throw new RangeError('Cannot divide by zero.');
  }
  return left / right;
}

function calculate(left, operator, right) {
  switch (operator) {
    case '+':
      return add(left, right);
    case '-':
      return subtract(left, right);
    case '*':
      return multiply(left, right);
    case '/':
      return divide(left, right);
    default:
      throw new Error(`Unsupported operator: ${operator}`);
  }
}

function main(args) {
  if (args.length !== 3) {
    throw new Error('Usage: node src/calculator.js <number> <+|-|*|/> <number>');
  }

  const [leftText, operator, rightText] = args;
  if (leftText.trim() === '' || rightText.trim() === '') {
    throw new TypeError('Operands must be finite numbers.');
  }

  const left = Number(leftText);
  const right = Number(rightText);
  console.log(calculate(left, operator, right));
}

if (require.main === module) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = { add, subtract, multiply, divide, calculate };

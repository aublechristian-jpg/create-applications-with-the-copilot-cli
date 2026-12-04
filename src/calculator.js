'use strict';

// Supported operations: +, -, *, /, %, ^, and sqrt.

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

function modulo(left, right) {
  assertFiniteOperands(left, right);
  if (right === 0) {
    throw new RangeError('Cannot calculate modulo with zero divisor.');
  }
  return left % right;
}

function power(base, exponent) {
  assertFiniteOperands(base, exponent);
  return base ** exponent;
}

function squareRoot(n) {
  if (!Number.isFinite(n)) {
    throw new TypeError('Operand must be a finite number.');
  }
  if (n < 0) {
    throw new RangeError('Cannot calculate the square root of a negative number.');
  }
  return Math.sqrt(n);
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
    case '%':
      return modulo(left, right);
    case '^':
    case '**':
      return power(left, right);
    case 'sqrt':
      return squareRoot(right === undefined ? left : right);
    default:
      throw new Error(`Unsupported operator: ${operator}`);
  }
}

function main(args) {
  if (args.length === 2 && args[0].toLowerCase() === 'sqrt') {
    const n = Number(args[1]);
    if (args[1].trim() === '') {
      throw new TypeError('Operand must be a finite number.');
    }
    console.log(squareRoot(n));
    return;
  }

  if (args.length === 2 && args[1].toLowerCase() === 'sqrt') {
    const n = Number(args[0]);
    if (args[0].trim() === '') {
      throw new TypeError('Operand must be a finite number.');
    }
    console.log(squareRoot(n));
    return;
  }

  if (args.length !== 3) {
    throw new Error('Usage: node src/calculator.js <number> <+|-|*|/|%|^> <number> or <number> sqrt');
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

module.exports = { add, subtract, multiply, divide, modulo, power, squareRoot, calculate };

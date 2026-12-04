'use strict';

const assert = require('node:assert/strict');
const { describe, it } = require('node:test');
const { add, subtract, multiply, divide, modulo, power, squareRoot, calculate } = require('../calculator');

describe('calculator operations', () => {
  it('adds numbers', () => {
    assert.equal(add(2, 3), 5);
    assert.equal(add(-2, 3), 1);
  });

  it('subtracts numbers', () => {
    assert.equal(subtract(10, 4), 6);
    assert.equal(subtract(4, 10), -6);
  });

  it('multiplies numbers', () => {
    assert.equal(multiply(45, 2), 90);
    assert.equal(multiply(-3, 2), -6);
  });

  it('divides numbers', () => {
    assert.equal(divide(20, 5), 4);
    assert.equal(divide(1, 4), 0.25);
  });

  it('rejects division by zero', () => {
    assert.throws(() => divide(1, 0), {
      name: 'RangeError',
      message: 'Cannot divide by zero.',
    });
  });

  it('calculates modulo', () => {
    assert.equal(modulo(5, 2), 1);
    assert.equal(modulo(10, 3), 1);
    assert.equal(modulo(-10, 3), -1);
  });

  it('rejects modulo by zero', () => {
    assert.throws(() => modulo(10, 0), {
      name: 'RangeError',
      message: 'Cannot calculate modulo with zero divisor.',
    });
  });

  it('calculates powers', () => {
    assert.equal(power(2, 3), 8);
    assert.equal(power(2, 10), 1024);
    assert.equal(power(5, 0), 1);
  });

  it('calculates square roots', () => {
    assert.equal(squareRoot(16), 4);
    assert.equal(squareRoot(9), 3);
    assert.equal(squareRoot(0), 0);
  });

  it('rejects negative square roots', () => {
    assert.throws(() => squareRoot(-1), {
      name: 'RangeError',
      message: 'Cannot calculate the square root of a negative number.',
    });
  });

  it('dispatches each supported operator', () => {
    assert.equal(calculate(2, '+', 3), 5);
    assert.equal(calculate(10, '-', 4), 6);
    assert.equal(calculate(45, '*', 2), 90);
    assert.equal(calculate(20, '/', 5), 4);
    assert.equal(calculate(5, '%', 2), 1);
    assert.equal(calculate(10, '%', 3), 1);
    assert.equal(calculate(2, '^', 3), 8);
    assert.equal(calculate(16, 'sqrt'), 4);
    assert.equal(calculate(9, 'sqrt'), 3);
  });

  it('rejects unsupported operators', () => {
    assert.throws(() => calculate(1, '@', 2), /Unsupported operator/);
  });

  it('rejects non-finite operands', () => {
    assert.throws(() => add(Infinity, 1), {
      name: 'TypeError',
      message: 'Operands must be finite numbers.',
    });
    assert.throws(() => divide(1, NaN), /finite numbers/);
    assert.throws(() => modulo(Infinity, 2), /finite numbers/);
    assert.throws(() => power(2, Infinity), /finite numbers/);
    assert.throws(() => squareRoot(Infinity), {
      name: 'TypeError',
      message: 'Operand must be a finite number.',
    });
  });
});

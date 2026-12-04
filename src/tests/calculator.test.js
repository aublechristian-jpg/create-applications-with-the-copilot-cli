'use strict';

const assert = require('node:assert/strict');
const { describe, it } = require('node:test');
const { add, subtract, multiply, divide, calculate } = require('../calculator');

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

  it('dispatches each supported operator', () => {
    assert.equal(calculate(2, '+', 3), 5);
    assert.equal(calculate(10, '-', 4), 6);
    assert.equal(calculate(45, '*', 2), 90);
    assert.equal(calculate(20, '/', 5), 4);
  });

  it('rejects unsupported operators', () => {
    assert.throws(() => calculate(1, '%', 2), /Unsupported operator/);
  });

  it('rejects non-finite operands', () => {
    assert.throws(() => add(Infinity, 1), {
      name: 'TypeError',
      message: 'Operands must be finite numbers.',
    });
    assert.throws(() => divide(1, NaN), /finite numbers/);
  });
});

'use strict';

const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { describe, test } = require('node:test');
const path = require('node:path');
const { calculate } = require('../calculator');

const calculatorPath = path.join(__dirname, '..', 'calculator.js');

describe('calculate', () => {
  test('adds the example values from the image', () => {
    assert.equal(calculate('2', '+', '3'), 5);
  });

  test('subtracts the example values from the image', () => {
    assert.equal(calculate('10', '-', '4'), 6);
  });

  test('multiplies the example values from the image', () => {
    assert.equal(calculate('45', '*', '2'), 90);
  });

  test('divides the example values from the image', () => {
    assert.equal(calculate('20', '/', '5'), 4);
  });

  test('handles decimal and negative operands', () => {
    assert.equal(calculate('-2.5', '+', '0.5'), -2);
    assert.equal(calculate('-3', '*', '2'), -6);
  });

  test('accepts zero as an operand', () => {
    assert.equal(calculate('0', '+', '0'), 0);
    assert.equal(calculate('8', '*', '0'), 0);
  });

  test('rejects division by zero', () => {
    assert.throws(() => calculate('20', '/', '0'), {
      message: 'Cannot divide by zero.',
    });
    assert.throws(() => calculate('20', '/', '-0'), {
      message: 'Cannot divide by zero.',
    });
  });

  test('rejects unsupported operators', () => {
    assert.throws(() => calculate('2', '%', '3'), {
      message: 'Unsupported operator: %',
    });
  });

  test('rejects invalid or non-finite operands', () => {
    for (const invalidNumber of ['', 'not-a-number', 'Infinity', 'NaN']) {
      assert.throws(() => calculate(invalidNumber, '+', '1'), {
        message: `Invalid number: ${invalidNumber}`,
      });
      assert.throws(() => calculate('1', '+', invalidNumber), {
        message: `Invalid number: ${invalidNumber}`,
      });
    }
  });
});

describe('calculator CLI', () => {
  test('prints a result for a valid calculation', () => {
    const result = spawnSync(process.execPath, [calculatorPath, '45', '*', '2'], {
      encoding: 'utf8',
    });

    assert.equal(result.status, 0);
    assert.equal(result.stdout, '90\n');
    assert.equal(result.stderr, '');
  });

  test('prints usage when arguments are missing', () => {
    const result = spawnSync(process.execPath, [calculatorPath], {
      encoding: 'utf8',
    });

    assert.equal(result.status, 1);
    assert.match(result.stderr, /Usage: node src\/calculator\.js/);
  });

  test('prints calculation errors and exits unsuccessfully', () => {
    const result = spawnSync(process.execPath, [calculatorPath, '20', '/', '0'], {
      encoding: 'utf8',
    });

    assert.equal(result.status, 1);
    assert.equal(result.stderr, 'Cannot divide by zero.\n');
  });
});

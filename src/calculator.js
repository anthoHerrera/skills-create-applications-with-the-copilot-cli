#!/usr/bin/env node
'use strict';

function toFiniteNumber(value) {
  const number = Number(value);
  if (!String(value).trim() || !Number.isFinite(number)) {
    throw new Error(`Invalid number: ${value}`);
  }
  return number;
}

function modulo(a, b) {
  const dividend = toFiniteNumber(a);
  const divisor = toFiniteNumber(b);
  if (divisor === 0) {
    throw new Error('Cannot modulo by zero.');
  }
  return dividend % divisor;
}

function power(base, exponent) {
  return toFiniteNumber(base) ** toFiniteNumber(exponent);
}

function squareRoot(n) {
  const number = toFiniteNumber(n);
  if (number < 0) {
    throw new Error('Cannot calculate the square root of a negative number.');
  }
  return Math.sqrt(number);
}

// Supported binary operators: addition (+), subtraction (-), multiplication (*),
// division (/), modulo (%), and exponentiation (^ or **). Use sqrt as a unary operator.
function calculate(left, operator, right) {
  const firstNumber = toFiniteNumber(left);
  if (operator === 'sqrt') {
    return squareRoot(firstNumber);
  }
  const secondNumber = toFiniteNumber(right);

  switch (operator) {
    case '+':
      return firstNumber + secondNumber;
    case '-':
      return firstNumber - secondNumber;
    case '*':
      return firstNumber * secondNumber;
    case '/':
      if (secondNumber === 0) {
        throw new Error('Cannot divide by zero.');
      }
      return firstNumber / secondNumber;
    case '%':
      return modulo(firstNumber, secondNumber);
    case '^':
    case '**':
      return power(firstNumber, secondNumber);
    default:
      throw new Error(`Unsupported operator: ${operator}`);
  }
}

function main(args) {
  if (args.length === 2 && args[0] === 'sqrt') {
    try {
      console.log(calculate(args[1], 'sqrt'));
    } catch (error) {
      console.error(error.message);
      process.exitCode = 1;
    }
    return;
  }

  if (args.length !== 3) {
    console.error('Usage: node src/calculator.js <number> <operator> <number> | node src/calculator.js sqrt <number>');
    process.exitCode = 1;
    return;
  }

  try {
    console.log(calculate(args[0], args[1], args[2]));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

if (require.main === module) {
  main(process.argv.slice(2));
}

module.exports = { calculate, modulo, power, squareRoot };

#!/usr/bin/env node
'use strict';

// Supported operations: addition (+), subtraction (-), multiplication (*), and division (/).
function calculate(left, operator, right) {
  const firstNumber = Number(left);
  const secondNumber = Number(right);

  if (!String(left).trim() || !Number.isFinite(firstNumber)) {
    throw new Error(`Invalid number: ${left}`);
  }

  if (!String(right).trim() || !Number.isFinite(secondNumber)) {
    throw new Error(`Invalid number: ${right}`);
  }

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
    default:
      throw new Error(`Unsupported operator: ${operator}`);
  }
}

function main(args) {
  if (args.length !== 3) {
    console.error('Usage: node src/calculator.js <number> <operator> <number>');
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

module.exports = { calculate };

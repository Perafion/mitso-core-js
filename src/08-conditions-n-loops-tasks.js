/* *************************************************************************************************
 *                                                                                                *
 * Please read the following tutorial before implementing tasks:                                   *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling  *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration              *
 *                                                                                                *
 ************************************************************************************************ */

function getFizzBuzz(number) {
  if (number % 3 === 0 && number % 5 === 0) {
    return 'FizzBuzz';
  }

  if (number % 3 === 0) {
    return 'Fizz';
  }

  if (number % 5 === 0) {
    return 'Buzz';
  }

  return number;
}

function getFactorial(n) {
  let result = 1;

  for (let number = 2; number <= n; number += 1) {
    result = result * number;
  }

  return result;
}

function getSumBetweenNumbers(start, end) {
  let sum = 0;

  for (let number = start; number <= end; number += 1) {
    sum = sum + number;
  }

  return sum;
}

function isTriangle(a, b, c) {
  return a + b > c && a + c > b && b + c > a;
}

function doRectanglesOverlap(rect1, rect2) {
  const firstRight = rect1.left + rect1.width;
  const secondRight = rect2.left + rect2.width;
  const firstBottom = rect1.top + rect1.height;
  const secondBottom = rect2.top + rect2.height;

  const separatedHorizontally = firstRight < rect2.left || secondRight < rect1.left;
  const separatedVertically = firstBottom < rect2.top || secondBottom < rect1.top;

  return !separatedHorizontally && !separatedVertically;
}

function isInsideCircle(circle, point) {
  const distanceX = point.x - circle.center.x;
  const distanceY = point.y - circle.center.y;
  const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

  return distance < circle.radius;
}

function findFirstSingleChar(str) {
  for (let index = 0; index < str.length; index += 1) {
    const character = str[index];

    if (str.indexOf(character) === str.lastIndexOf(character)) {
      return character;
    }
  }

  return null;
}

function getIntervalString(a, b, isStartIncluded, isEndIncluded) {
  const start = Math.min(a, b);
  const end = Math.max(a, b);
  const leftBracket = isStartIncluded ? '[' : '(';
  const rightBracket = isEndIncluded ? ']' : ')';
  return `${leftBracket}${start}, ${end}${rightBracket}`;
}

function reverseString(str) {
  return str.split('').reverse().join('');
}

function reverseInteger(num) {
  const absoluteNumber = Math.abs(num);
  const reversed = reverseString(absoluteNumber.toString());
  const reversedNumber = parseInt(reversed, 10);

  return Math.sign(num) * reversedNumber;
}

function isCreditCardNumber(ccn) {
  const cardNumber = ccn.toString();
  let sum = 0;
  let shouldDouble = false;

  for (let index = cardNumber.length - 1; index >= 0; index -= 1) {
    let digit = parseInt(cardNumber[index], 10);

    if (shouldDouble) {
      digit = digit * 2;

      if (digit > 9) {
        digit = digit - 9;
      }
    }

    sum = sum + digit;
    shouldDouble = !shouldDouble;
  }

  return sum % 10 === 0;
}

function getDigitalRoot(num) {
  let result = num;

  while (result > 9) {
    const digits = result.toString().split('');
    let sum = 0;

    for (let index = 0; index < digits.length; index += 1) {
      sum = sum + parseInt(digits[index], 10);
    }

    result = sum;
  }

  return result;
}

function isBracketsBalanced(str) {
  const stack = [];
  const openingBrackets = '([{<';
  const closingBrackets = ')]}>';
  const pairs = {
    ')': '(', ']': '[', '}': '{', '>': '<',
  };

  for (let index = 0; index < str.length; index += 1) {
    const character = str[index];

    if (openingBrackets.includes(character)) {
      stack.push(character);
    } else if (closingBrackets.includes(character)) {
      const lastOpeningBracket = stack.pop();

      if (lastOpeningBracket !== pairs[character]) {
        return false;
      }
    }
  }

  return stack.length === 0;
}

function toNaryString(num, n) {
  return num.toString(n);
}

function getCommonDirectoryPath(paths) {
  if (paths.length === 0) {
    return '';
  }

  const splitPaths = paths.map((path) => path.split('/'));
  const firstPath = splitPaths[0];
  let commonLength = 0;

  for (let index = 0; index < firstPath.length; index += 1) {
    const isCommon = splitPaths.every((path) => path[index] === firstPath[index]);

    if (!isCommon) {
      break;
    }

    commonLength = index + 1;
  }

  if (commonLength === 0) {
    return '';
  }

  const commonPath = firstPath.slice(0, commonLength).join('/');
  return `${commonPath}/`;
}

function getMatrixProduct(firstMatrix, secondMatrix) {
  const result = [];

  for (let rowIndex = 0; rowIndex < firstMatrix.length; rowIndex += 1) {
    const row = [];

    for (let columnIndex = 0; columnIndex < secondMatrix[0].length; columnIndex += 1) {
      let sum = 0;

      for (let index = 0; index < firstMatrix[rowIndex].length; index += 1) {
        sum = sum + firstMatrix[rowIndex][index] * secondMatrix[index][columnIndex];
      }

      row.push(sum);
    }

    result.push(row);
  }

  return result;
}

function evaluateTicTacToePosition(position) {
  const lines = [
    [position[0][0], position[0][1], position[0][2]],
    [position[1][0], position[1][1], position[1][2]],
    [position[2][0], position[2][1], position[2][2]],
    [position[0][0], position[1][0], position[2][0]],
    [position[0][1], position[1][1], position[2][1]],
    [position[0][2], position[1][2], position[2][2]],
    [position[0][0], position[1][1], position[2][2]],
    [position[0][2], position[1][1], position[2][0]],
  ];

  for (let index = 0; index < lines.length; index += 1) {
    const [first, second, third] = lines[index];

    if (first && first === second && first === third) {
      return first;
    }
  }
  return undefined;
}

module.exports = {
  getFizzBuzz,
  getFactorial,
  getSumBetweenNumbers,
  isTriangle,
  doRectanglesOverlap,
  isInsideCircle,
  findFirstSingleChar,
  getIntervalString,
  reverseString,
  reverseInteger,
  isCreditCardNumber,
  getDigitalRoot,
  isBracketsBalanced,
  toNaryString,
  getCommonDirectoryPath,
  getMatrixProduct,
  evaluateTicTacToePosition,
};

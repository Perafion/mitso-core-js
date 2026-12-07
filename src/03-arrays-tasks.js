/* ********************************************************************************************
 *                                                                                            *
 * Please read the following tutorial before implementing tasks:                               *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array     *
 *                                                                                            *
 * NOTE : Please do not use loops! All tasks can be implemented using standard Array methods  *
 *                                                                                            *
 ******************************************************************************************** */

/**
 * Returns an index of the specified element in array or -1 if element is not found
 */
function findElement(array, value) {
  return array.indexOf(value);
}

/**
 * Generates an array of odd numbers of the specified length
 */
function generateOdds(length) {
  return Array.from({ length: length }, (item, index) => {
    return index * 2 + 1;
  });
}

/**
 * Returns the doubled array - elements of the specified array
 * are repeated twice using original order
 */
function doubleArray(array) {
  return array.concat(array);
}

/**
 * Returns an array of positive numbers from the specified array in original order
 */
function getArrayOfPositives(array) {
  return array.filter((item) => typeof item === 'number' && item > 0);
}

/**
 * Returns the array with strings only in the specified array (in original order)
 */
function getArrayOfStrings(array) {
  return array.filter((item) => typeof item === 'string');
}

/**
 * Removes falsy values from the specified array
 */
function removeFalsyValues(array) {
  return array.filter((item) => Boolean(item));
}

/**
 * Returns the array of uppercase strings from the specified array
 */
function getUpperCaseStrings(array) {
  return array.map((item) => item.toUpperCase());
}

/**
 * Returns the array of string lengths from the specified string array.
 */
function getStringsLength(array) {
  return array.map((item) => item.length);
}

/**
 * Inserts the item into specified array at specified index
 */
function insertItem(array, item, index) {
  array.splice(index, 0, item);
  return array;
}

/**
 * Returns the n first items of the specified array
 */
function getHead(array, n) {
  return array.slice(0, n);
}

/**
 * Returns the n last items of the specified array
 */
function getTail(array, n) {
  if (n === 0) {
    return [];
  }

  return array.slice(-n);
}

/**
 * Returns CSV representation of two-dimensional numeric array.
 */
function toCsvText(array) {
  const rows = array.map((row) => row.join(','));

  return rows.join('\n');
}

/**
 * Transforms the numeric array into the according array of squares:
 *   f(x) = x * x
 */
function toArrayOfSquares(array) {
  return array.map((item) => item * item);
}

/**
 * Transforms the numeric array to the according moving sum array:
 */
function getMovingSum(array) {
  let sum = 0;
  return array.map((item) => {
    sum += item;
    return sum;
  });
}

/**
 * Returns every second item from the specified array:
 */
function getSecondItems(array) {
  return array.filter((item, index) => index % 2 === 1);
}

/**
 * Propagates every item in sequence its position times
 */
function propagateItemsByPositionIndex(array) {
  return array.flatMap((item, index) => {
    const count = index + 1;
    return Array(count).fill(item);
  });
}

/**
 * Returns the 3 largest numbers from the specified array
 */
function get3TopItems(array) {
  const sortedArray = array.slice();
  sortedArray.sort((first, second) => second - first);

  return sortedArray.slice(0, 3);
}

/**
 * Returns the number of positive numbers from specified array
 */
function getPositivesCount(array) {
  const positiveNumbers = getArrayOfPositives(array);
  return positiveNumbers.length;
}

/**
 * Sorts digit names
 */
function sortDigitNamesByNumericOrder(array) {
  const digits = {
    zero: 0,
    one: 1,
    two: 2,
    three: 3,
    four: 4,
    five: 5,
    six: 6,
    seven: 7,
    eight: 8,
    nine: 9,
  };
  const sortedArray = array.slice();
  return sortedArray.sort((first, second) => digits[first] - digits[second]);
}

/**
 * Returns the sum of all items in the specified array of numbers
 */
function getItemsSum(array) {
  return array.reduce((sum, item) => sum + item, 0);
}

/**
 * Returns the number of all falsy value in the specified array
 */
function getFalsyValuesCount(array) {
  const falsyValues = array.filter((item) => !item);
  return falsyValues.length;
}

/**
 * Returns a number of all occurrences of the specified item in an array
 */
function findAllOccurrences(array, item) {
  const matchingItems = array.filter((element) => element === item);
  return matchingItems.length;
}

/**
 * Concatenates all elements from specified array into single string with ',' delimiter
 */
function toStringList(array) {
  return array.join(',');
}

/**
 * Sorts the specified array by country name first and city name
 */
function sortCitiesArray(array) {
  const sortedArray = array.slice();

  return sortedArray.sort((first, second) => {
    if (first.country === second.country) {
      return first.city.localeCompare(second.city);
    }

    return first.country.localeCompare(second.country);
  });
}

/**
 * Creates an identity matrix of the specified size
 */
function getIdentityMatrix(size) {
  return Array.from({ length: size }, (row, rowIndex) => {
    return Array.from({ length: size }, (column, columnIndex) => {
      if (rowIndex === columnIndex) {
        return 1;
      }

      return 0;
    });
  });
}

/**
 * Creates an array of integers from the specified start to end (inclusive)
 */
function getIntervalArray(start, end) {
  const length = end - start + 1;
  return Array.from({ length }, (item, index) => start + index);
}

/**
 * Returns array containing only unique values from the specified array.
 */
function distinct(array) {
  const uniqueItems = new Set(array);
  return Array.from(uniqueItems);
}

/**
 * Groups elements of the specified array by key.
 */
function group(array, keySelector, valueSelector) {
  const result = new Map();

  array.forEach((item) => {
    const key = keySelector(item);
    const value = valueSelector(item);

    if (!result.has(key)) {
      result.set(key, []);
    }

    result.get(key).push(value);
  });

  return result;
}

/**
 * Projects each element of the specified array to a sequence
 * and flattens the resulting sequences into one array.
 */
function selectMany(array, childrenSelector) {
  return array.flatMap(childrenSelector);
}

/**
 * Returns an element from the multidimensional array by the specified indexes.
 */
function getElementByIndexes(array, indexes) {
  let result = array;

  indexes.forEach((index) => {
    result = result[index];
  });

  return result;
}

/**
 * Swaps the head and tail of the specified array:
 */
function swapHeadAndTail(array) {
  if (array.length <= 1) {
    return array;
  }

  const half = Math.floor(array.length / 2);
  const head = array.slice(0, half);
  const middle = array.slice(half, array.length - half);
  const tail = array.slice(array.length - half);

  return tail.concat(middle, head);
}

module.exports = {
  findElement,
  generateOdds,
  doubleArray,
  getArrayOfPositives,
  getArrayOfStrings,
  removeFalsyValues,
  getUpperCaseStrings,
  getStringsLength,
  insertItem,
  getHead,
  getTail,
  toCsvText,
  toStringList,
  toArrayOfSquares,
  getMovingSum,
  getSecondItems,
  propagateItemsByPositionIndex,
  get3TopItems,
  getPositivesCount,
  sortDigitNamesByNumericOrder,
  getItemsSum,
  getFalsyValuesCount,
  findAllOccurrences,
  sortCitiesArray,
  getIdentityMatrix,
  getIntervalArray,
  distinct,
  group,
  selectMany,
  getElementByIndexes,
  swapHeadAndTail,
};

/* ************************************************************************************************
 *                                                                                                *
 * Please read the following tutorial before implementing tasks:                                   *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise       *
 *                                                                                                *
 ************************************************************************************************ */

/**
 * Return Promise object that is resolved with string value === 'Hooray!!! She said "Yes"!',
 * if boolean value === true is passed, resolved with string value === 'Oh no, she said "No".',
 * if boolean value === false is passed, and rejected
 * with error message === 'Wrong parameter is passed! Ask her again.',
 * if is not boolean value passed
 */
function willYouMarryMe(isPositiveAnswer) {
  if (typeof isPositiveAnswer !== 'boolean') {
    return Promise.reject(new Error('Wrong parameter is passed! Ask her again.'));
  }

  if (isPositiveAnswer) {
    return Promise.resolve('Hooray!!! She said "Yes"!');
  }

  return Promise.resolve('Oh no, she said "No".');
}

/**
 * Return Promise object that should be resolved with array containing plain values.
 * Function receive an array of Promise objects.
 */
function processAllPromises(array) {
  return Promise.all(array);
}

/**
 * Return Promise object that should be resolved with value received from
 * Promise object that will be resolved first.
 * Function receive an array of Promise objects.
 */
function getFastestPromise(array) {
  return Promise.race(array);
}

/**
 * Return Promise object that should be resolved with value that is
 * a result of action with values of all the promises that exists in array.
 * If some of promise is rejected you should catch it and process the next one.
 */
function chainPromises(array, action) {
  let promiseChain = Promise.resolve();

  array.forEach((currentPromise) => {
    promiseChain = promiseChain.then((previousResult) => {
      return currentPromise.then((currentResult) => {
        if (previousResult === undefined) {
          return currentResult;
        }

        return action(previousResult, currentResult);
      }).catch(() => previousResult);
    });
  });

  return promiseChain;
}

module.exports = {
  willYouMarryMe,
  processAllPromises,
  getFastestPromise,
  chainPromises,
};

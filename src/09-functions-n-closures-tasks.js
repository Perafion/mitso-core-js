/* *********************************************************************************************
 *                                                                                             *
 * Please read the following tutorial before implementing tasks:                                *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions                     *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function   *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/arguments       *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures                            *
 *                                                                                             *
 ********************************************************************************************* */

/**
 * Returns the functions composition of two specified functions f(x) and g(x).
 */
function getComposition(f, g) {
  return (value) => {
    const intermediateResult = g(value);
    return f(intermediateResult);
  };
}

/**
 * Returns the math power function with the specified exponent
 */
function getPowerFunction(exponent) {
  return (x) => x ** exponent;
}

/**
 * Returns the polynom function of one argument based on specified coefficients.
 */
function getPolynom(...coefficients) {
  if (coefficients.length === 0) {
    return null;
  }

  return (value) => {
    let result = 0;

    for (let index = 0; index < coefficients.length; index += 1) {
      const coefficient = coefficients[index];
      const power = coefficients.length - 1 - index;
      result = result + coefficient * (value ** power);
    }

    return result;
  };
}

/**
 * Memoizes passed function and returns function
 * which invoked first time calls the passed function and then always returns cached result.
 */
function memoize(func) {
  let hasCachedResult = false;
  let result;
  return (...argumentsList) => {
    if (!hasCachedResult) {
      result = func(...argumentsList);
      hasCachedResult = true;
    }
    return result;
  };
}

/**
 * Returns the function trying to call the passed function and if it throws,
 * retrying it specified number of attempts.
 */
function retry(func, attempts) {
  return (...argumentsList) => {
    for (let attempt = 1; attempt <= attempts; attempt += 1) {
      try {
        return func(...argumentsList);
      } catch (error) {
        if (attempt === attempts) {
          throw error;
        }
      }
    }

    return undefined;
  };
}

/**
 * Returns the logging wrapper for the specified method,
 */
function logger(func, logFunc) {
  return (...args) => {
    const serializedArguments = args.map((argument) => JSON.stringify(argument));
    const argumentString = serializedArguments.join(',').replace(/\s/g, '');
    const functionName = func.name || 'anonymous';
    const message = `${functionName}(${argumentString})`;

    logFunc(`${message} starts`);
    const result = func(...args);
    logFunc(`${message} ends`);

    return result;
  };
}

/**
 * Return the function with partial applied arguments
 */
function partialUsingArguments(func, ...initialArguments) {
  return (...additionalArguments) => {
    const allArguments = initialArguments.concat(additionalArguments);
    return func(...allArguments);
  };
}

/**
 * Returns the id generator function that returns next integer starting
 * from specified number every time when invoking.
 */
function getIdGeneratorFunction(startFrom) {
  let currentId = startFrom;
  return () => {
    const id = currentId;
    currentId += 1;
    return id;
  };
}

module.exports = {
  getComposition,
  getPowerFunction,
  getPolynom,
  memoize,
  retry,
  logger,
  partialUsingArguments,
  getIdGeneratorFunction,
};

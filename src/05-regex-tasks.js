/* *******************************************************************************************
 *                                                                                           *
 * Plese read the following tutorial before implementing tasks:                              *
 * https://developer.mozilla.org/en/docs/Web/JavaScript/Guide/Regular_Expressions            *
 *                                                                                           *
 * You can use the next web site in order to check and build regexps:                        *
 * https://regexr.com                                                                        *
 *                                                                                           *
 ******************************************************************************************* */

/**
 * Returns the regexp that matches a GUID string representation
 * '{XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX}',
 * where X is hexadecimal digit (0,1,2...,9,A,a,B,b,C,c,D,d,F,f)
 */
function getRegexForGuid() {
  return /^\{[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}\}$/;
}

/**
 * Returns the regexp that matches all the strings from first column
 * but of them from the second
 *
 * NOTE : the regex length should be < 13
 */
function getRegexForPitSpot() {
  return /p[^e](?!r).*t/;
}

/**
 * Returns the password validator regex.
 */
function getPasswordValidator(minLength) {
  const pattern = `^(?!.*__.*)(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)[a-zA-Z0-9_]{${minLength},}$`;
  return new RegExp(pattern);
}

module.exports = {
  getRegexForGuid,
  getRegexForPitSpot,
  getPasswordValidator,
};

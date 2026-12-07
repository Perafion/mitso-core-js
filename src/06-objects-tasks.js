/* eslint-disable */
/* ************************************************************************************************
 *                                                                                                *
 * Please read the following tutorial before implementing tasks:                                   *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Object_initializer *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object        *
 *                                                                                                *
 ************************************************************************************************ */

/**
 * Returns the rectangle object with width and height parameters and getArea() method
 */
function Rectangle(width, height) {
  this.width = width;
  this.height = height;
  this.getArea = function () {
    return this.width * this.height;
  };
}

/**
 * Returns the JSON representation of specified object
 */
function getJSON(object) {
  return JSON.stringify(object);
}

/**
 * Returns the object of specified type from JSON representation
 */
function fromJSON(proto, json) {
  const data = JSON.parse(json);
  const object = Object.create(proto);

  return Object.assign(object, data);
}

/**
 * Css selectors builder
 *
 * Each complex selector can consists of type, id, class, attribute, pseudo-class
 * and pseudo-element selectors.
 */

class Selector {
  constructor(parts = '', order = []) {
    this.parts = parts;
    this.order = order;
  }

  checkOrder(type, currentOrder) {
    const orderMap = {
      element: 1, id: 2, class: 3, attr: 4, pseudoClass: 5, pseudoElement: 6,
    };

    const singleUseTypes = ['element', 'id', 'pseudoElement'];
    const isRepeated = currentOrder.includes(type);

    if (isRepeated && singleUseTypes.includes(type)) {
      throw new Error('Element, id and pseudo-element should not occur more then one time inside the selector');
    }

    if (currentOrder.length > 0) {
      const lastType = currentOrder[currentOrder.length - 1];
      if (orderMap[type] < orderMap[lastType]) {
        throw new Error('Selector parts should be arranged in the following order: element, id, class, attribute, pseudo-class, pseudo-element');
      }
    }

    return currentOrder.concat(type);
  }

  element(value) {
    const newOrder = this.checkOrder('element', this.order);
    return new Selector(this.parts + value, newOrder);
  }

  id(value) {
    const newOrder = this.checkOrder('id', this.order);
    return new Selector(`${this.parts}#${value}`, newOrder);
  }

  class(value) {
    const newOrder = this.checkOrder('class', this.order);
    return new Selector(`${this.parts}.${value}`, newOrder);
  }

  attr(value) {
    const newOrder = this.checkOrder('attr', this.order);
    return new Selector(`${this.parts}[${value}]`, newOrder);
  }

  pseudoClass(value) {
    const newOrder = this.checkOrder('pseudoClass', this.order);
    return new Selector(`${this.parts}:${value}`, newOrder);
  }

  pseudoElement(value) {
    const newOrder = this.checkOrder('pseudoElement', this.order);
    return new Selector(`${this.parts}::${value}`, newOrder);
  }

  stringify() {
    return this.parts;
  }
}

const cssSelectorBuilder = {
  element(value) {
    return new Selector().element(value);
  },
  id(value) {
    return new Selector().id(value);
  },
  class(value) {
    return new Selector().class(value);
  },
  attr(value) {
    return new Selector().attr(value);
  },
  pseudoClass(value) {
    return new Selector().pseudoClass(value);
  },
  pseudoElement(value) {
    return new Selector().pseudoElement(value);
  },
  combine(selector1, combinator, selector2) {
    const combinedParts = `${selector1.stringify()} ${combinator} ${selector2.stringify()}`;
    return new Selector(combinedParts);
  },
};

module.exports = {
  Rectangle,
  getJSON,
  fromJSON,
  cssSelectorBuilder,
};

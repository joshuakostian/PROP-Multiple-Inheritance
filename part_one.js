const myObject = {
  create(prototypeList) {
    let o = Object.create(myObject);
    o.prototypes = prototypeList == null ? [] : prototypeList.slice();
    return o;
  },

  call(funcName, parameters) {
    let result = searchForFunc(funcName, this);
    if (result != null) {
      return result.apply(this, parameters);
    }
    throw new Error(`Func: ${funcName}, does not exist`);
  },

  addPrototype(prototype) {
    if (canReach(prototype, this)) {
      throw new Error("Circular dependency. 'this' is already an ancestor to 'prototype'.");
    }
    this.prototypes.push(prototype);
  },
};

function searchForFunc(funcName, obj) {
  if (obj.hasOwnProperty(funcName)) {
    return obj[funcName];
  }
  for (const parent of obj.prototypes) {
    const result = searchForFunc(funcName, parent);
    if (result != null) {
      return result;
    }
  }
  return null;
}

function canReach(currNode, targetNode) {
  if (currNode === targetNode) {
    return true;
  }
  for (const parent of currNode.prototypes) {
    if (canReach(parent, targetNode)) {
      return true;
    }
  }
  return false;
}

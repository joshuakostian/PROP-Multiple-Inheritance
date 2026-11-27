const myObject = {
  create: function (prototypeList) {
    let o = Object.create(myObject);
    o.prototypes = prototypeList == null ? [] : prototypeList.slice();
    return o;
  },

  call: function (funcName, parameters) {
    let result = searchForFunc(funcName, this);
    if (result != null) {
      return result.apply(this, parameters);
    }
    throw new Error(`Func: ${funcName}, does not exist`);
  },

  addPrototype: function (prototype) {
    if (canReach(prototype, this)) {
      throw new Error("Circular dependency. 'this' is already a ancestor to 'prototype'.");
    }
    this.prototypes.push(prototype);
  },
};

function searchForFunc(funcName, obj) {
  if (obj.hasOwnProperty(funcName)) {
    return obj[funcName];
  }
  for (let i = 0; i < obj.prototypes.length; i++) {
    if (searchForFunc(funcName, obj.prototypes[i])) {
      return result;
    }
  }
  return null;
}

function canReach(start, target) {
  if (start === target) {
    return true;
  }
  for (let i = 0; i < start.prototypes.length; i++) {
    if (canReach(start.prototypes[i], target)) {
      return true;
    }
  }
  return false;
}

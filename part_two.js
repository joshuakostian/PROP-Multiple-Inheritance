const classPrototype = {
  new: function () {
    let i = Object.create(instancePrototype);
    i.instanceClass = this;
    return i;
  },
  addSuperClass: function (superclass) {
    if (canReach(superclass, this)) {
      throw new Error("Circular dependency. 'this' is already an ancestor to 'superclass'.");
    }
    this.superclasses.push(superclass);
  },
};

const instancePrototype = {
  call: function (funcName, parameters) {
    let found = this.hasOwnProperty(funcName)
      ? this[funcName]
      : searchForFunc(funcName, this.instanceClass);
    if (found != null) {
      return found.apply(this, parameters);
    }
    throw new Error(`Func: ${funcName}, does not exist`);
  },
};

function createClass(className, superClassList) {
  let c = Object.create(classPrototype);
  c.superclasses = superClassList == null ? [] : superClassList.slice();
  c.className = className;
  return c;
}

function searchForFunc(funcName, obj) {
  if (obj.hasOwnProperty(funcName)) {
    return obj[funcName];
  }
  for (let i = 0; i < obj.superclasses.length; i++) {
    let result = searchForFunc(funcName, obj.superclasses[i]);
    if (result != null) {
      return result;
    }
  }
  return null;
}

function canReach(start, target) {
  if (start === target) {
    return true;
  }
  for (let i = 0; i < start.superclasses.length; i++) {
    if (canReach(start.superclasses[i], target)) {
      return true;
    }
  }
  return false;
}

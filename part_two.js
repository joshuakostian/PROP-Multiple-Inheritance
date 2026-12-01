const classPrototype = {
  new() {
    let i = Object.create(instancePrototype);
    i.instanceClass = this;
    return i;
  },
  addSuperClass(superclass) {
    if (canReach(superclass, this)) {
      throw new Error("Circular dependency. 'this' is already an ancestor to 'superclass'.");
    }
    this.superclasses.push(superclass);
  },
};

const instancePrototype = {
  call(funcName, parameters) {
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
  for (const parent of obj.superclasses) {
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
  for (const parent of currNode.superclasses) {
    if (canReach(parent, targetNode)) {
      return true;
    }
  }
  return false;
}

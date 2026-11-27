# PROP Multiple Inheritance

An exercise in the JavaScript object model, implementing multiple inheritance
two different ways.

## Part One — Prototypes
`part_one.js` builds a prototype-based object system:
- `myObject.create(prototypeList)` — creates an object with a list of prototype
  parents
- `myObject.call(funcName, parameters)` — invokes a method, found via depth-first
  search through the prototype chain
- `myObject.addPrototype(prototype)` — adds a parent, rejected if it would create
  a circular dependency

## Part Two — Class Inheritance
`part_two.js` builds a class-based system that separates classes from instances:
- `createClass(className, superClassList)` — defines a class with superclasses
- `class.new()` — creates an instance of a class
- `instance.call(funcName, parameters)` — invokes a method on the class chain

Both parts resolve methods with depth-first search and guard against circular
inheritance using `canReach`.

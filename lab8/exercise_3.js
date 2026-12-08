`use strict`

const contract = (fn, ...types) => {
  return (...args) => {
    
    for (let i = 0; i < args.length; i++) {
      const arg = args[i];
      const expectedType = types[i];
      const expectedName = expectedType.name.toLowerCase();

      if (typeof arg !== expectedName) {
        throw new TypeError(`Argument type ${expectedName} expected`);
      }
    }

    const res = fn(...args);

    const resultType = types[types.length - 1];
    const expectedResultName = resultType.name.toLowerCase();

    if (typeof res !== expectedResultName) {
      throw new TypeError(`Result type ${expectedResultName} expected`);
    }

    return res;
  };
};


const add = (a, b) => a + b;
const addNumbers = contract(add, Number, Number, Number);
const res1 = addNumbers(2, 3);
console.dir(res1); 

const concat = (s1, s2) => s1 + s2;
const concatStrings = contract(concat, String, String, String);
const res2 = concatStrings('Hello ', 'world!');
console.dir(res2); 
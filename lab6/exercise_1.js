'use strict';

const pipe = (...fns) => {
  for (let i = 0; i < fns.length; i++) {
    if (typeof fns[i] !== 'function') {
      throw new Error('Argument is not a function');
    }
  }

  return (x) => {
    let res = x;
    for (let i = 0; i < fns.length; i++) {
      const fn = fns[i];
      res = fn(res);
    }
    return res;
  };
};


const inc = x => ++x;
const twice = x => x * 2;
const cube = x => x ** 3;

const f1 = pipe(inc, twice, cube);
console.log(f1(5)); 

const f2 = pipe(inc, inc);
console.log(f2(7)); 
`use strict`;

const compose = (...fns) => {
  const handlers = [];

  const composed = (x) => {
    let res = x;
    try {
      for (let i = fns.length - 1; i >= 0; i--) {
        const fn = fns[i];
        res = fn(res);
      }
      return res;
    } catch (err) {
      for (let i = 0; i < handlers.length; i++) {
        const handler = handlers[i];
        handler(err);
      }
      return undefined;
    }
  };

  composed.on = (eventName, callback) => {
    if (eventName === 'error') {
      handlers.push(callback);
    }
  };

  return composed;
};

const inc = x => ++x;
const twice = x => x * 2;
const cube = x => x ** 3;

const f1 = compose(inc, twice, cube);
console.log(f1(5));

const boom = x => {
  if (x > 5) throw new Error('Число завелике!');
  return x * 10;
};

const f2 = compose(inc, boom);

f2.on('error', (e) => {
  console.log('Спіймали помилку:', e.message);
});

console.log(f2(2)); 
console.log(f2(10));
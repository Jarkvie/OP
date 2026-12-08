`use strict`

const iterate = (object, callback) => {
  for (const key in object) {
    const value = object[key];
    callback(key, value, object);
  }
};

obj = {a: 1,b: 2,c: 3};

iterate(obj, (key,value) => {console.log({key,value})});
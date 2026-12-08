`use strict`

const unique = (array) => {
  const result = [];
  for (let i = 0; i < array.length; i++) {
    const item = array[i];
    if (!result.includes(item)) {
      result.push(item);
    }
  }
  return result;
};

console.log(unique([1,2,3,3,3,4,5,7,6,7]));
console.log(unique(["Hello","Hello","Hello!","Same","Same"]));
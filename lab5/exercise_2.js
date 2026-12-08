`use strict`

function array() {
  const arr = [];

  function element(i) {
    return arr[i];
  }

  element.push = function (value) {
    arr.push(value);
  };

  element.pop = function () {
    return arr.pop();
  };

  return element;
}

const arr = array();

arr.push('first');
arr.push('second');
arr.push('third');

console.log(arr(0)); 
console.log(arr(1)); 
console.log(arr(2)); 

console.log(arr.pop()); 
console.log(arr.pop()); 
console.log(arr.pop()); 

console.log(arr.pop()); 
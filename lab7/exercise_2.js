`use strict` 

'use strict';

const removeElements = (arr, ...items) => {
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const index = arr.indexOf(item);
    if (index !== -1) {
      arr.splice(index, 1);
    }
  }
};

// Перевірка:
const array1 = [1, 2, 3, 4, 5, 6, 7];
removeElements(array1, 5, 1, 6);
console.log(array1); // [2, 3, 4, 7]

const array2 = ['Kiev', 'Beijing', 'Lima', 'Saratov'];
removeElements(array2, 'Lima', 'Berlin', 'Kiev');
console.log(array2); // ['Beijing', 'Saratov']
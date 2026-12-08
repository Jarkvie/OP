`use strict`

const removeElement = (arr, item) => {
  const index = arr.indexOf(item);
  if (index !== -1) {
    arr.splice(index, 1);
  }
};

const array1 = [1,2,3,4,5,6,7];
removeElement(array1,6);
console.log(array1); 

const array2 = ["Kiev", "New-York", "Berlin", "London"];
removeElement(array2,"New-York");
console.log(array2);
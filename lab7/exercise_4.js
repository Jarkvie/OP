`use strict`

const difference = (arr1, arr2) => {
  const result = [];
  for (let i = 0; i < arr1.length; i++) {
    const item = arr1[i];
    if (!arr2.includes(item)) {
      result.push(item);
    }
  }
  return result;
};

const array1 = [1,2,3,4,5,6,7];
const array2 = [1,3,5,7];
console.log(difference(array1,array2));

const strArray1 = ["1","2","3","4","5","6","7"];
const strArray2 = ["2","4","6"];
console.log(difference(strArray1,strArray2));
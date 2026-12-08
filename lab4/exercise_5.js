`use strict` 

function sum(...args) {
    return args.reduce((acc,curVal) => acc + curVal, 0);
}

console.log(sum(1,2,3,4,5,6,7,8,9,10));
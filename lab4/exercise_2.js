`use strict`

function sum(...args) {
    let sum = 0;
    for(const i of args) {
        sum += i;
    }
    return sum;
}
console.log(sum(1,2,3,4,5,6,7,8,9,10));
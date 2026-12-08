`use strict`

function sum(...args) {
    let sum = 0;
    for(let i = 0; i < args.length; i++){
        sum += args[i];
    }
    return sum;
}

console.log(sum(3,2,52,4,1,6,35,67));
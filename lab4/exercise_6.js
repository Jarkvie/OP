`use strict`
const arr = [[1, 2, 69], [4, 67, 6], [333, 8, 9]];
function max(arr) {
    let maxVal  = arr[0][0];
    for(let i = 0;i < arr.length ;i++) {
        for(let i2 = 0;i2 < arr[i].length;i2++) {
            if(arr[i][i2] > maxVal) {
                maxVal = arr[i][i2];
            }
        } 
    }
    return maxVal;
}

console.log(max(arr));
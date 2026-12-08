`use strict`

function outerFunc(...theA) {

    let arr = [];
    arr.push(...theA);

    function innerFunc(...theB) {

        if(typeof theB[0] === "number") {
            return arr.reduce((acc,item) => item(acc),theB[0])
        }else {
            arr.push(...theB);
            return innerFunc;
        }

    }

    return innerFunc;
    
}

console.log(outerFunc(x => x * 2)(x => ++x)(x => x ** 2)(67));

`use strict`

const persons = {
  Leonardo: { born: 1870, died: 1924 },
  Sam: { born: 1893, died: 1976 },
  John: { born: 1869, died: 1948 },
  James: { born: 1901, died: 1989 },
};

function Age(obj) {
    let retObj = {};
    for(let i in obj) {
        let age = obj[i].died - obj[i].born;
        retObj[i] = age;
    }
    return retObj;
}
console.log(Age(persons));
const names = ['Bob', 'Bill', 'Garfield', 'Riker'];

const empty = [];

console.log(empty);
console.log(empty.length);
empty.length = 10;

console.log(empty);
console.log(empty.length);


const mixed = ['Bob', true, 20, undefined];

// Dense vs Sparse array
const denseArr = [undefined, undefined, undefined];
const sparseArr = [];
sparseArr.length = 3;

console.log(denseArr.length == sparseArr.length);
console.log(denseArr);
console.log(sparseArr);

// Numbers Array
const digits = [0,1,2,3,4,5,6,7,8,9];
console.log(digits);

console.log(digits[digits.length - 1]);
console.log(digits[40000]);

console.log(names);
names[0] = 'Marvin';
names[1] = 'Luke';
names[names.length] = 'Bender';

console.log(names);

// Array destructuring assignment
const [ firstName, secondName, thirdName ] = names;

console.log(firstName);
console.log(secondName);
console.log(thirdName);


const[fName, sName, ...restNames] = names;

console.log(fName);
console.log(sName);
console.log(restNames);

// iterate over array with for
for (let i = 0; i < names.length; i++) {
    console.log(names[i]);
}

// iterate over array with for-of
console.log('----------------- for-of');
for (const name of names) {
    console.log(name);
}
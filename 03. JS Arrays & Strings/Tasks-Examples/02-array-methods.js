const cars = ['BMW', 'Audi', 'Mercedes', 'Toyota', 'Mazda'];
console.log(cars);

// Pop - remove last element (mutating)
const lastCar = cars.pop();
console.log(cars);
console.log(lastCar);

// Shift - remove first element (mutating)
const firstCar = cars.shift();
console.log(cars);
console.log(firstCar);

// Unshift - add element in the beginning of the array (mutating)
cars.unshift('BMW');
console.log(cars);

// Splice - remove element at position (mutating)
// const removedCars = cars.splice(2, 1);
// console.log(removedCars);
// console.log(cars);

// Reverse - reverses the array index (mutating)
const reversedCars = cars.reverse();
console.log(cars);
console.log(reversedCars);
console.log(cars === reversedCars);
cars.reverse();

// Join - create string from array (non-mutating)
const carsList = cars.join(', ');
console.log(carsList);

// Slice - return shallow copy of a portion of an array (non-mutating)
console.log(cars);
const bestCars = cars.slice(1, 4);
console.log(bestCars);

// includes - check if element is in the array (non-mutating)
const hasBmw = cars.includes('BMW');
console.log(hasBmw);

// index of - check if element is in the array and return index (non-mutating)
// returns 0 if the element is not found (non-mutating)
const indexOfBmw = cars.indexOf('BMW1');
console.log(indexOfBmw);

// forEach - executes code for every element of the array (non-mutating) (iterator)
cars.forEach(function(car) {
    console.log(car);
})

// map - create a new array with values based on the original array (non-mutating) (iterative)
const lowerCaseCars = cars.map(function(car) {
    return car.toLocaleLowerCase();
});

console.log(lowerCaseCars);
console.log(cars);

// find - return the first value found in the array or undefined (non-mutating) (iterative)
function startsWithT(car) {
    return car.startsWith('T');
}

const carsWithT = cars.find(startsWithT);
console.log(carsWithT);

// filter - find all elements based on condition (non-mutating) (iterative)
cars.push('Moskwich');
const carsWithM = cars.filter(function(car) {
    return car.startsWith('M');
});

console.log(carsWithM);
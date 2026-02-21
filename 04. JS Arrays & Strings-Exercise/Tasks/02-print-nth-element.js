// function solve(arr, step) {
//     const resultArray = [];

//     for (let i = 0; i < arr.length; i += step) {
//         resultArray.push(arr[i]);
//     }

//     return resultArray;
// }

// function solve(array, step) {
//     const newArr = [];

//     array.forEach(function(element, index) {
//         if (index % step === 0) {
//             newArr.push(array[index]);
//         }
//     });

//     return newArr;
// }

// function solve(array, step) {
//     return array.filter(function(element, index) {
//         return index % step === 0;
//     });
// }

function solve(array, step) {
    return array.filter((e, i) => i % step == 0);
}

console.log(solve(['dsa',
    'asd', 
    'test', 
    'tset'], 
     2)); 
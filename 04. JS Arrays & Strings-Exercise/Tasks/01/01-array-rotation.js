// function solve(arr, rotationsCount) {
//     for (let i = 0; i < rotationsCount; i++) {
//         for (let j = 1; j < arr.length; j++) {
//             let temp = arr[j];
//             arr[j] = arr[j - 1];
//             arr[j - 1] = temp;
//         }
//     }

//     const result = arr.join(' ');
//     console.log(result);
// }

function solve(array, rotationCount) {

    for (let i = 0; i < rotationCount; i++) {
        array.push(array.shift());
    }

    console.log(array.join(' '));

}

solve([2, 4, 15, 31], 2);
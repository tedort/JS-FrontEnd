// function solve(input) {
//     const zippedArray = [];
//     const initialArrayLength = input.length;

//     input.sort((a, b) => a - b);

//     for (let i = 0; i < initialArrayLength; i++) {
//         let el = 0;
//         if (i % 2 == 0) {
//             el = input.shift();
//         } else {
//             el = input.pop();
//         }
//         zippedArray.push(el);
//     }

//     return zippedArray;
// }

function solve(input) {
    input.sort(function(a, b) {
        return a - b;
    });

    const counter = [...new Array(input.length).keys()];

    return counter.reduce(function(result, i) {
        if (i % 2 == 0) {
            return [ ...result, input.shift() ];
        } else {
            return [ ...result, input.pop() ];
        }
    }, []);
}

console.log(solve([5, 2, 7, 1, 9]));
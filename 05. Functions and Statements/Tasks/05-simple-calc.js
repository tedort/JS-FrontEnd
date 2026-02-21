// function solve(numOne, numTwo, operator) {
//     switch (operator) {
//         case 'add':
//             return numOne + numTwo;
//         case 'subtract':
//             return numOne - numTwo;
//         case 'multiply':
//             return numOne * numTwo;
//         case 'divide':
//             return numOne / numTwo;
//     }
// }

const solve = (numOne, numTwo, operator) => {
    const operations = {
        multiply: (a, b) => a * b,
        divide: (a, b) => a / b,
        add: (a, b) => a + b,
        subtract: (a, b) => a - b,
    };

    console.log(operations[operator](numOne, numTwo));
}

solve(5, 5, 'multiply');
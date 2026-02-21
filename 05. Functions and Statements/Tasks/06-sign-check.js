function solve(numOne, numTwo, numThree) {
    const nums = [numOne, numTwo, numThree];
    const negativeCount = nums.filter(num => num < 0).length;

    console.log(negativeCount % 2 == 0 ? 'Positive' : 'Negative');
}

// const solve = (numOne, numTwo, numThree) => {
//     const nums = [numOne, numTwo, numThree];
//     const negativeCount = nums.filter(num => num < 0).length;

//     console.log(negativeCount % 2 == 0 ? 'Positive' : 'Negative');
// }

solve(-5, 1, 1);
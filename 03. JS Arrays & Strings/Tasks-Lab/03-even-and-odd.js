function solve(arr) {
    let evenSum = 0, oddSum = 0;

    for (let num of arr) {
        if (num % 2 == 0) {
            evenSum += num;
        } else {
            oddSum += num;
        }
    }

    const difference = evenSum - oddSum;
    console.log(difference);
}

solve([2, 4, 6, 8, 10]);
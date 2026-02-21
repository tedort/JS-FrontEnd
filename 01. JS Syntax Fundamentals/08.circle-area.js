function solve(num) {
    let result;

    if (typeof num != 'number') {
        console.log(`We can not calculate the circle area, because we receive a ${typeof num}.`);
    }

    else {
        result = Math.PI * Math.pow(num, 2);
        console.log(result.toFixed(2));
    }
}

solve('5');
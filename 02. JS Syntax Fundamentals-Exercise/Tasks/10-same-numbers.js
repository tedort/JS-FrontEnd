function solve(num) {
    const numberToString = num.toString();
    let sum = Number(numberToString[0]);
    let isSame = true;

    for (let i = 1; i < numberToString.length; i++) {
        if (numberToString[i] != numberToString[i - 1]) {
            isSame = false;
        }
        sum += Number(numberToString[i]);
    }

    console.log(isSame);
    console.log(sum);
}

solve(1234);
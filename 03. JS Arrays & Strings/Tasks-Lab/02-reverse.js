function solve(n, array) {
    let newArr = array.splice(0, n);
    newArr.reverse();

    const result = newArr.join(' ');

    console.log(result);
}

solve(2, [66, 43, 75, 89, 47]);
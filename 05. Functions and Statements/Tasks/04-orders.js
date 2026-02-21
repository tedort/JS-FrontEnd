function solve(product, quantity) {
    let singlePrice = 0;
    
    if (product === 'coffee') {
        singlePrice = 1.5;
    } else if (product === 'water') {
        singlePrice = 1;
    } else if (product === 'coke') {
        singlePrice = 1.4;
    } else if (product === 'snacks') {
        singlePrice = 2;
    }

    console.log(`${(singlePrice * quantity).toFixed(2)}`);
}

solve('coffee', 2);
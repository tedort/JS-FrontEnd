function solve(yield) {
    let days = 0;
    let spiceExtracted = 0;
    let spiceConsumed = 0;

    while (yield >= 100) {
        days++;
        spiceExtracted = yield - 26;
        spiceConsumed += spiceExtracted;
        yield -= 10;
    }

    if (spiceConsumed >= 26) {
       spiceConsumed -= 26; 
    }

    console.log(days);
    console.log(spiceConsumed);
}

solve(111);
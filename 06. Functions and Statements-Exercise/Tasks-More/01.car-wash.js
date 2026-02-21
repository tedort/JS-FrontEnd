function washCar(commands) {
    const operations = [];

    operations['soap'] = (num) => num + 10;
    operations['water'] = (num) => num * 1.2;
    operations['vacuum cleaner'] = (num) => num * 1.25;
    operations['mud'] = (num) => num * 0.9;

    let result = 0;

    commands.forEach(command => {
        if (operations[command]) {
            result = operations[command](result);
        }
    });

    console.log(`The car is ${result.toFixed(2)}% clean.`);
}

washCar(["soap", "water", "mud", "mud", "water", "mud", "vacuum cleaner"]);
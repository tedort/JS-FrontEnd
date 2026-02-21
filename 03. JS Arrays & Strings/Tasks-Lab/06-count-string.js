function solve(text, word) {
    const splitText = text.split(' ');
    let counter = 0;

    for (let singleWord of splitText) {
        if (singleWord == word) {
            counter++;
        }
    }

    console.log(counter);
}

solve('softuni is great place for learning new programming languages', 'softuni');
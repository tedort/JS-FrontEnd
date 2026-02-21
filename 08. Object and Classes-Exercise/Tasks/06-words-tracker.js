function solve(input) {
    const wordsToFind = input.shift().split(' ');

    let result = {};

    wordsToFind.forEach(word => {
        result[word] = 0;
    });

    input.forEach(word => {
        if ( wordsToFind.includes(word) ) {
            result[word]++;
        }
    });

    const sortedEntries = Object.entries(result).sort((a, b) => b[1] - a[1]);

    for (const [key, value] of sortedEntries) {
        console.log(`${key} - ${value}`);
    }
}

solve([
    'is the', 
    'first', 'sentence', 'Here', 'is', 'another', 'the', 'And', 'finally', 'the', 'the', 'sentence']
    );
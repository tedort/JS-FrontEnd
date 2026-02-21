function solve(input) {
    let words = input.split(' ');
    words = words.map(word => word.toLowerCase());

    let occurrences = {};

    words.forEach(word => {
        if ( ! Object.keys(occurrences).includes(word)) {
            occurrences[word] = 0;
        }
        occurrences[word]++;

    });

    const filteredWords = Object.entries(occurrences)
        .filter(([key, value]) => value % 2 !== 0)
        .map(([key]) => key);

    console.log(filteredWords.join(' '));
}

solve('Java C# Php PHP Java PhP 3 C# 3 1 5 C#');
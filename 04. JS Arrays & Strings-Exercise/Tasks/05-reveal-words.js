function solve(words, sentece) {

    words = words.split(', ');
    
    for (let word of words) {
        sentece = sentece.replace( '*'.repeat(word.length), word );
    }

    console.log(sentece);
}

solve('great', 'softuni is ***** place for learning new programming languages');
solve('great, learning', 'softuni is ***** place for ******** new programming languages');
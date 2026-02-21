function solve(inputString) {
    let words = inputString.split(/[ ,.;!?]+/).filter(word => word.length > 0);
    
    let result = words.map(word => word.toUpperCase()).join(', ');

    console.log(result);
}

solve('Functions in JS can be nested, i.e. hold other functions');
// function solve(sentence) {
//     const words = sentence.split(' ');

//     for (let word of words) {
//         if (word.startsWith('#') && word.length > 1) {

//             let isValid = true;
//             for (let i = 0; i < word.length; i++) {
//                 const asciiCode = word.charCodeAt(i);
//                 if (!((asciiCode >= 65 && asciiCode <= 90) || (asciiCode >= 97 || asciiCode <= 122))) {
//                     isValid = false;
//                     continue;
//                 }
//             }

//             if (isValid) {
//                 console.log(word.substring(1));
//             }
//         }
//     }
// }

function solve(sentence) {
    let pattern = /#[A-Za-z]+/g;
    const captures = sentence.match(pattern);

    captures.forEach(function(element){
        console.log(element.substring(1));
    });
}

solve('Nowadays everyone uses # to tag a #special word in #socialMedia');
// solve('The symbol # is known #variously in English-speaking #regions as the #number sign');
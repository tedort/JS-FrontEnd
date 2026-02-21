const text = 'Lorem, ipsum dolor sit amet, consectetur adipiscing elit. Sed turpis tortor, sollicitudin sit amet dolor eu, maximus bibendum mauris.';

// Regular expression literal
const pattern = /([A-z])[a-z]+/g;

// RegExp class
const pattern2 = new RegExp('[A-z][a-z]', 'g');

// ---- REGEX METHODS ----
// Test
const result = pattern.test(text);
console.log(result);

// Exec
const execResult = pattern.exec(text);
console.log(execResult);

// ---- STRING METHODS ----
// Match
console.log('Match ---');
const matchResult = text.match(pattern);
console.log(matchResult);

// Match All
console.log('MatchAll ---');
const matchAllResult = text.matchAll(pattern);
console.log(matchAllResult);

// Replace
const replacedText = text.replace(pattern, '****');
console.log(replacedText);

// Split
const input = 'first.second/third|fourth';
const words = input.split(/[\.\/|]/g);
console.log(words);
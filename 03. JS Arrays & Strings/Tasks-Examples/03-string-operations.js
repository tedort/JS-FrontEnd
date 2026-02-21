// Literals
const singleQuoteLiteral = 'text';
const doubleQuoteLiteral = "text";
const templateLiteral = `Some longer ${singleQuoteLiteral}`;

console.log(templateLiteral);

// Escaping
const quoteText = 'quote: "Fancy quote"';
const singleQuoteText = "K'vo staa?";
const escapedCharacters = 'quote: \'Some Fance Quote\'';

console.log(escapedCharacters);

// Concatenation operator
const firstString = 'We are bob.';
const secondString = 'We are legion.';
const greet = firstString + ' ' + secondString;
console.log(greet);

// concatenation method
console.log(firstString.concat(' ' + secondString));

// indexOf
const text = 'Lorem, ipsum dolor sit amet, consectetur adipiscing elit. Sed turpis tortor, sollicitudin sit amet dolor eu, maximus bibendum mauris.';
const firstDolorIndex = text.indexOf('dolor');
const lastDolorIndex = text.lastIndexOf('dolor');
console.log(firstDolorIndex, lastDolorIndex);

// substring
const subText = text.substring(0, firstDolorIndex);
console.log(text);
console.log(subText);

// replace
const replaceDolorText = text.replaceAll('dolor', '---------');
console.log(replaceDolorText);

// split
const loremArr = text.split(' ');
const sentences = text.split('. ');
console.log(sentences);

// includes
const hasDolor = text.includes('dolor');
console.log(hasDolor);

// repeat
console.log('Tra' + 'la'.repeat(3));

// trim
const stringWithSpacing = '      some  text  here       ';
console.log(stringWithSpacing);
console.log(stringWithSpacing.trimEnd());
console.log(stringWithSpacing.trimStart());
console.log(stringWithSpacing.trim().replaceAll('  ', ' '));

// startsWith endsWith
console.log(text.startsWith('Lorem'));
console.log(text.endsWith('.'));

// padStart padEnd
const number = 10;
const binaryString = number.toString(2);
console.log(binaryString);
console.log(binaryString.padStart(8, '0'));

const decimalNumber = 0.011;
console.log(decimalNumber.toString().padEnd(8, '0'));
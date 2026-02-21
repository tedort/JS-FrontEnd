// function to be converted to arrow function
const doubleExpression = function(number) {
    return number * 2;
}

// Arrow function with statement body
const doubleStatementBody = (number) => {
    return number * 2;
}

// Arrow function with expression body
const doubleExpressionBody = (number) => number * 2;

// Arrow function with expression body with single parameter
const doubleSingleParameterExpressionBody = n => n * 2;

const array = [1, 2, 3];

const result = array.filter(el => el % 2 === 0);
console.log(result);
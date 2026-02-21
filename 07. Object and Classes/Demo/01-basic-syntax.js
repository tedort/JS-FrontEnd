// Object literal
let firstCat = { name: 'Zuza', age: 8}
console.log(firstCat);

// Multiline literal
let secondCat = {
    name: 'Aria',
    hairAmount: 'Lots',
    age: 1,
    'does-it-like-to-be-petted': true,
    weight_in_grams: 800,
}

secondCat.weight_in_grams = 500;

// Empty object
let someCat = {}

// Set property dynamically - with dot syntax
someCat.name = 'Boban';
someCat.age = 2;
someCat.isMale = true;

// Set property dynamically - with bracket syntax
someCat['isCrazy'] = true;

// Set property programmaticaly & dynamically - with bracket syntax
let sanityCheck = 'isCrazy';
console.log(someCat[sanityCheck]);

// Declare a method in object literal
const replicant = {
    name: 'Bob',
    isMoving: true,
    status: function() {
        console.log('Working on stuff...');
    },
    isBusy: () => {
        console.log('Not busy');
    },
    isAnnoyed() {
        console.log('Not annoyed');
    }
}

replicant.status();
replicant.isBusy();
replicant.isAnnoyed();

replicant.isBusy = () => {
    console.log('Always busy!');
}

replicant.isBusy();

firstCat.sister = secondCat;
someCat.sister = secondCat;

console.log(secondCat);
console.log('----');
console.log(firstCat);
console.log(someCat);

// Object keys
console.log( Object.keys(secondCat) );

// Object values
console.log( Object.values(secondCat) );

// Object entries
console.log( Object.entries(secondCat) );

console.log( typeof secondCat.name );
console.log( typeof firstCat.sister );

for (const property in secondCat) {
    console.log(property, secondCat[property]);
}
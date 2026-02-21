let secondCat = {
    name: 'Aria',
    hairAmount: 'Lots',
    age: 1,
    'does-it-like-to-be-petted': true,
    weight_in_grams: 800,
}

// Convert object to JSON
let secondCatAsJSON = JSON.stringify(secondCat);
console.log(secondCatAsJSON);
console.log(typeof secondCatAsJSON);

// Convert JSON to object
let convertedFromJSON = JSON.parse(secondCatAsJSON);
console.log( convertedFromJSON );
console.log( typeof convertedFromJSON );

let jsonString = '{ "testKey":"testValue" }';
let objectFromStringVar = JSON.parse(jsonString);
console.log(objectFromStringVar);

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

// Convert object to JSON
let replicantAsJSON = JSON.stringify(replicant);
console.log( replicantAsJSON );
console.log(typeof replicantAsJSON);
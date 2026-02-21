const replicant = {
    name: 'Bob',
    speed: 3000000000,
    location: undefined,
}

console.log(replicant);

console.log( replicant.hasOwnProperty('location') );

delete replicant['location'];

console.log( replicant );

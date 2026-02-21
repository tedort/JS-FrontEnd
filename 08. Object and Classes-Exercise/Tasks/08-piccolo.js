// function solve(input) {

//     let parking = {};

//     input.forEach(element => {
//         const line = element.split(', ');
//         if (line[0] == 'IN') {
//             parking[line[1]] = 'IN';
//         } else if (line[0] == 'OUT') {
//             parking[line[1]] = 'OUT';
//         }
//     });

//     const result = Object.entries(parking)
//         .filter(([key, value]) => value === 'IN')
//         .map(([key]) => key)
//         .sort();

//     if (result.length === 0) {
//         console.log('Parking Lot is Empty');
//     } else {
//         console.log(result.join('\n'));
//     }
// }

function solve(input) {

    const parking = {};

    input.forEach(entry => {
        
        const [ direction, carNumber ] = entry.split(', ');

        if ( direction == 'IN' ) {
            if ( ! parking.hasOwnProperty(carNumber) ) parking[carNumber] = 1;
        } else {
            if ( parking.hasOwnProperty(carNumber) ) delete parking[carNumber];
        }

    });

    Object.entries(parking).sort().forEach(([carNumber]) => console.log(carNumber));
}

solve(['IN, CA2844AA',
    'IN, CA1234TA',
    'OUT, CA2844AA',
    'IN, CA9999TT',
    'IN, CA2866HI',
    'OUT, CA1234TA',
    'IN, CA2844AA',
    'OUT, CA2866HI',
    'IN, CA9876HH',
    'IN, CA2822UU']
    );

solve(['IN, CA2844AA',
    'IN, CA1234TA',
    'OUT, CA2844AA',
    'OUT, CA1234TA']
    );
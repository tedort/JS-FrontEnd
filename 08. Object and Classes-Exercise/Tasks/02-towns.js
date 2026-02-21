// function solve(input) {
//     const towns = [];

//     input.forEach(element => {
//         const row = element.split(' | ');
//         let newTown = {};
//         newTown.town = row[0];
//         newTown.latitude = Number(row[1]).toFixed(2);
//         newTown.longitude = Number(row[2]).toFixed(2);
//         towns.push(newTown);
//     });

//     towns.forEach(town => {
//         console.log(town);
//     });

// }

function solve(input) {

    input.forEach(element => {
        let [ town, latitude, longitude] = element.split(' | ');
        latitude = Number(latitude).toFixed(2);
        longitude = Number(longitude).toFixed(2);
        console.log({town, latitude, longitude});
    });

}

solve(['Sofia | 42.696552 | 23.32601', 'Beijing | 39.913818 | 116.363625']);
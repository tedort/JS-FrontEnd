function solve(input) {
    const superHeroesCount = Number(input.shift());

    const heroes = [];

    for (let i = 0; i < superHeroesCount; i++) {
        const splitRow = input[0].split('-');
        const hero = {
            name: splitRow[0],
            power: splitRow[1].split(','),
            energy: Number(splitRow[2])
        }

        heroes.push(hero);
        input.shift();
    }

    input.forEach(element => {
        const line = element.split(' * ');

        const heroName = line[1];
        const givenHero = heroes.find(hero => hero.name == heroName);

        if (line[0] == 'Use Power') {

            const heroPower = line[2];
            const heroEnergy = Number(line[3]);
            
            if (givenHero.power.includes(heroPower) && givenHero.energy >= heroEnergy) {
                givenHero.energy -= heroEnergy;
                console.log(`${givenHero.name} has used ${heroPower} and now has ${givenHero.energy} energy!`);
            } else {
                console.log(`${givenHero.name} is unable to use ${heroPower} or lacks energy!`);
            }

        } else if (line[0] == 'Train') {

            let givenEnergy = Number(line[2]);
            const sumResult = givenHero.energy + givenEnergy;

            if (givenHero.energy == 100) {
                console.log(`${givenHero.name} is already at full energy!`);
            } else {
                if (sumResult <= 100) {
                    givenHero.energy = sumResult;
                } else {
                    givenEnergy = 100 - givenHero.energy;
                    givenHero.energy = 100;
                }
                console.log(`${givenHero.name} has trained and gained ${givenEnergy} energy!`);
            }
            
        } else if (line[0] == 'Learn') {
            const newPower = line[2];
            if ( ! givenHero.power.includes(newPower) ) {
                givenHero.power.push(newPower);
                console.log(`${givenHero.name} has learned ${newPower}!`);
            } else {
                console.log(`${givenHero.name} already knows ${newPower}.`);
            }
        }
    });

    heroes.forEach(hero => {
        console.log(`Superhero: ${hero.name}`);
        console.log(`- Superpowers: ${hero.power.join(', ')}`);
        console.log(`- Energy: ${hero.energy}`);
    });
}

// solve(["3",
//     "Iron Man-Repulsor Beams,Flight-80",
//     "Thor-Lightning Strike,Hammer Throw-10",
//     "Hulk-Super Strength-60",
//     "Hulk-Super Strength-60",
//     "Use Power * Iron Man * Flight * 30",
//     "Train * Thor * 20",
//     "Train * Hulk * 50",
//     "Learn * Hulk * Thunderclap",
//     "Use Power * Hulk * Thunderclap * 70",
//     "Evil Defeated!"
// ]);

solve([
    "2",
    "Iron Man-Repulsor Beams,Flight-100",
    "Thor-Lightning Strike,Hammer Throw-50",
    "Train * Thor * 20",
    "Learn * Thor * Hammer Throw",
    "Use Power * Iron Man * Repulsor Beams * 30",
    "Evil Defeated!"
]);
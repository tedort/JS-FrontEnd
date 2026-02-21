function solve(input) {
    const farmersCount = Number(input.shift());

    let farmers = [];

    for (let i = 0; i < farmersCount; i++) {
        const line = input[0].split(' ');
        const farmer = {
            name: line[0],
            workArea: line[1],
            tasks: line[2].split(',')
        };
        farmers.push(farmer);
        input.shift();
    }

    input.forEach(line => {
        const splitLine = line.split(' / ');
        const command = splitLine[0];
        const farmerName = splitLine[1];
        const foundWorker = farmers.find(farmer => farmer.name == farmerName);

        if (command == 'Execute') {

            const workArea = splitLine[2];
            const task = splitLine[3];
            if (foundWorker.workArea == workArea && foundWorker.tasks.includes(task)) {
                console.log(`${farmerName} has executed the task: ${task}!`);
            } else {
                console.log(`${farmerName} cannot execute the task: ${task}.`);
            }


        } else if (command == 'Change Area') {

            const workArea = splitLine[2];
            foundWorker.workArea = workArea;
            console.log(`${farmerName} has changed their work area to: ${workArea}`);

        } else if (command == 'Learn Task') {

            const newTask = splitLine[2];
            if (foundWorker.tasks.includes(newTask)) {
                console.log(`${farmerName} already knows how to perform ${newTask}.`);
            } else {
                foundWorker.tasks.push(newTask);
                console.log(`${farmerName} has learned a new task: ${newTask}.`);
            }

        }

    });

    farmers.forEach(farmer => {
        console.log(`Farmer: ${farmer.name}, Area: ${farmer.workArea}, Tasks: ${farmer.tasks.sort().join(', ')}`);
    })
}

solve([
    "3",
  "Alex apiary harvesting,honeycomb",
  "Emma barn milking,cleaning",
  "Chris garden planting,weeding",
  "Execute / Alex / apiary / harvesting",
  "Learn Task / Alex / beeswax",
  "Execute / Alex / apiary / beeswax",
  "Change Area / Emma / apiary",
  "Execute / Emma / apiary / milking",
  "Execute / Chris / garden / watering",
  "Learn Task / Chris / pruning",
  "Execute / Chris / garden / pruning",
  "End"
  ]);
function processCrystals(input) {
    const targetThickness = input[0]; // Desired final thickness
    const chunks = input.slice(1);   // Thickness of the crystal chunks

    chunks.forEach((chunk) => {
        console.log(`Processing chunk ${chunk} microns`);

        let currentThickness = chunk;

        // Define helper functions for each operation
        const cut = () => currentThickness /= 4;
        const lap = () => currentThickness *= 0.8;
        const grind = () => currentThickness -= 20;
        const etch = () => currentThickness -= 2;
        const xray = () => currentThickness += 1;
        const transportAndWash = () => currentThickness = Math.floor(currentThickness);

        // Perform operations starting with the one that removes the most material
        const performOperation = (operation, condition, operationName) => {
            let count = 0;
            while (condition()) {
                operation();
                count++;
            }
            if (count > 0) {
                console.log(`${operationName} x${count}`);
                transportAndWash();
                console.log("Transporting and washing");
            }
        };

        // Cut operation
        performOperation(cut, () => currentThickness / 4 >= targetThickness, "Cut");

        // Lap operation
        performOperation(lap, () => currentThickness * 0.8 >= targetThickness, "Lap");

        // Grind operation
        performOperation(grind, () => currentThickness - 20 >= targetThickness, "Grind");

        // Etch operation
        performOperation(etch, () => currentThickness - 2 >= targetThickness - 1, "Etch"); // Allow for X-ray at the end

        // X-ray operation (only once if needed)
        if (currentThickness === targetThickness - 1) {
            xray();
            console.log("X-ray x1");
        }

        console.log(`Finished crystal ${targetThickness} microns`);
    });
}

const input = [1375, 50000, 2000, 1400];
processCrystals(input);

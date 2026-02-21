function printDna(length) {

    const sequence = 'ATCGTTAGGG';

    let index = 0;

    function getRow(rowNumber) {
        let row = '';

        if (index >= sequence.length) {
            index = 0;
        }
        
        if (rowNumber === 0 || rowNumber % 4 === 0) {
            row = `**${sequence[index++]}${sequence[index++]}**`;
        } else if (rowNumber % 2 !== 0) {
            row = `*${sequence[index++]}--${sequence[index++]}*`;
        } else if (rowNumber % 2 === 0 && rowNumber % 4 !== 0) {
            row = `${sequence[index++]}----${sequence[index++]}`;
        }

        return row;
    }

    for (let i = 0; i < length; i++) {
        console.log(getRow(i));
    }
}

printDna(15);
function solve() {
    const number = Number(document.querySelector('#input').value);
    const selection = document.querySelector('#selectMenuTo').value;
    const resultField = document.querySelector('#result');

    if (selection === 'binary') {
        resultField.value = number.toString(2);
    } else if (selection === 'hexadecimal') {
        resultField.value = number.toString(16).toUpperCase();
    }
    
}
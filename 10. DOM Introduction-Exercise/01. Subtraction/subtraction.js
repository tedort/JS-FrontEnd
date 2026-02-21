function subtract() {
    const firstNumber = document.querySelector('#firstNumber');
    const secondNumber = document.querySelector('#secondNumber');
    const resultField = document.querySelector('#result');

    resultField.textContent += Number(firstNumber.value) - Number(secondNumber.value);
}
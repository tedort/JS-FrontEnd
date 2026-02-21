function calc() {
    const firstNum = document.querySelector('#num1');
    const secondNum = document.querySelector('#num2');
    const sum = document.querySelector('#sum');

    sum.value = Number(firstNum.value) + Number(secondNum.value);
}
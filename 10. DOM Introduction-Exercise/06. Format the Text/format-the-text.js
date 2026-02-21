// function solve() {
//     const input = document.querySelector('#input');
//     const resultField = document.querySelector('#output');
//     resultField.textContent = '';

//     if (input.value === '') return;

//     const text = input.value.split('.');
//     console.log(text.length);
//     let currentText = '';
//     for (let i = 0; i < text.length; i++) {
//       if (i % 3 == 0 || i == text.length - 1) {
//         resultField.innerHTML += `<p>${currentText}</p>`
//         currentText = '';
//       }

//       currentText += text[i];
//     }

//     input.value = '';
// }

function solve() {

    const inputEl = document.querySelector('#input');
    const outputEl = document.querySelector('#output');

    const sentences = inputEl.value.split('. ');
    const sentPerPar = 3;

    const numberOfParagraphs = Math.ceil(sentences.length / sentPerPar);

    let output = '';

    for (let i = 0; i < numberOfParagraphs; i++) {
        const p = i * numberOfParagraphs;
        output += '<p>';
        output += sentences.slice(p, (p + sentPerPar)).join('. ');
        output += '</p>';
    }

    outputEl.innerHTML = output;
}
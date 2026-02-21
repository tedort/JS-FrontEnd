function extractText() {
    // Get all list items
    // Get textarea element
    // Update textarea value

    const listElements = document.querySelectorAll('ul li');
    const textareaElement = document.querySelector('#result');

    for (const element of listElements) {
        textareaElement.value += element.textContent + '\n';
    }

}
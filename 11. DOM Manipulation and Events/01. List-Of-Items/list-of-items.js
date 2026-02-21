function addItem() {
    const container = document.querySelector('#items');
    const input = document.querySelector('#newItemText');

    if (input.value == '') return;

    const newChild = document.createElement('li');
    newChild.textContent = input.value;

    const newItem = container.appendChild(newChild);
    input.value = '';
}
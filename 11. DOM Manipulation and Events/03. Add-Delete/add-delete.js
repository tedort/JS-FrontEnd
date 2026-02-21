function addItem() {

    function removeItem() {
        this.parentElement.remove();
    }

    const container = document.querySelector('#items');
    const input = document.querySelector('#newItemText');

    const deleteItem = document.createElement('a');
    deleteItem.textContent = '[Delete]';
    deleteItem.href = '#';
    deleteItem.addEventListener('click', removeItem);

    if (input.value == '') return;

    const newChild = document.createElement('li');
    newChild.textContent = input.value;
    newChild.appendChild(deleteItem);

    container.appendChild(newChild);
    input.value = '';
    
}
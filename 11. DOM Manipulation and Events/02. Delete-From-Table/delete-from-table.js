function deleteByEmail() {
    const searchStr = document.querySelector('input[name="email"]').value.toLowerCase();
    const people = document.querySelectorAll('table tbody tr td:nth-child(even)');
    const result = document.querySelector('#result');

    if ( searchStr == '' ) return;

    people.forEach(person => {
        if ( person.textContent.toLowerCase().includes(searchStr) ) {
            person.parentElement.remove();
            result.textContent = 'Deleted.';
        } else {
            result.textContent = 'Not found.';
        }
    });
}
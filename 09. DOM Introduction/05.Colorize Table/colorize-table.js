function colorize() {
    const rows = document.querySelectorAll('tbody tr');

    for (let i = 1; i < rows.length; i += 2) {
        rows[i].style.backgroundColor = 'teal';
    }
}
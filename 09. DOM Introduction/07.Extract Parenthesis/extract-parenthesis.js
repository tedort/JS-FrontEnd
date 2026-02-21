function extract(elementId) {
    const text = document.querySelector('#' + elementId).textContent.trim();

    const pattern = /\(([^()]+)\)/g;

    console.log([...text.matchAll(pattern)].map(el => el[1]).join('; '));
}
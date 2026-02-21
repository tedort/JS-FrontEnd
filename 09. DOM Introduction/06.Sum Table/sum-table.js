function sumTable() {
   const prices = document.querySelectorAll('tbody tr:not(:last-child) td:nth-child(even)');
   const sumField = document.querySelector('#sum');

   let sum = 0;

   for (const price of prices) {
    sum += Number(price.textContent);
   }

   sumField.textContent = sum;
}
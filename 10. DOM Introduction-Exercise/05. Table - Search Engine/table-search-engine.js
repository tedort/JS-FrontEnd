function solve() {
   const rows = document.querySelectorAll('table tbody tr');
   const search = document.querySelector('#searchField');

   if (search.value === '') return;
   
   for (const element of rows) {
      if (element.textContent.includes(search.value)) {
         element.classList.add('select');
      } else {
         element.classList.remove('select');
      }
   }

   search.value = '';
}
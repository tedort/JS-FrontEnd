function solve() {
   const towns = document.querySelectorAll('ul li');
   const searchText = document.querySelector('#searchText');
   const resultField = document.querySelector('#result');
   let matchesCount = 0;

   for (const town of towns) {
      if (town.textContent.includes(searchText.value)) {
         town.style.fontWeight = 'bold';
         town.style.textDecoration = 'underline';
         matchesCount++
      } else {
         town.style.fontWeight = 'inherit';
         town.style.textDecoration = 'inherit';
      }
   }

   console.log(matchesCount);
   resultField.textContent = `${matchesCount} matches found`;
}
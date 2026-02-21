window.addEventListener("load", solve);

function solve() {
    const buttonAdd = document.querySelector('#add-btn');
    const checkListEl = document.querySelector('#check-list');
    const laptopsList = document.querySelector('#laptops-list');
    const buttonClear = document.querySelector('button.clear');

    buttonAdd.addEventListener('click', addLaptopEventHandler);

    buttonClear.addEventListener('click', e => {
      location.reload();
    })

    function addLaptopEventHandler(e) {
      const laptopModelEl = document.querySelector('#laptop-model');
      const storageEl = document.querySelector('#storage');
      const priceEl = document.querySelector('#price');

      if (laptopModelEl.value == '' || storageEl.value == '' || priceEl.value == '') {
        return;
      }

      const newLaptopObject = {
        name: laptopModelEl.value,
        memory: Number(storageEl.value),
        price: Number(priceEl.value)
      };

      const newLiEl = document.createElement('li');
      newLiEl.classList.add('laptop-item');

      const newArticleEl = document.createElement('article');

      const paraName = document.createElement('p');
      paraName.textContent = laptopModelEl.value;

      const paraMemory = document.createElement('p');
      paraMemory.textContent = `Memory: ${storageEl.value} TB`;

      const paraPrice = document.createElement('p');
      paraPrice.textContent = `Price: ${priceEl.value}$`;

      newArticleEl.appendChild(paraName);
      newArticleEl.appendChild(paraMemory);
      newArticleEl.appendChild(paraPrice);

      const buttonEdit = document.createElement('button');
      buttonEdit.classList.add('btn', 'edit');
      buttonEdit.textContent = 'edit';

      
      const buttonOk = document.createElement('button');
      buttonOk.classList.add('btn', 'ok');
      buttonOk.textContent = 'ok';
      
      newLiEl.appendChild(newArticleEl);
      newLiEl.appendChild(buttonEdit);
      newLiEl.appendChild(buttonOk);
      
      checkListEl.appendChild(newLiEl);
      buttonAdd.disabled = true;
      
      laptopModelEl.value = '';
      storageEl.value = '';
      priceEl.value = '';


      buttonEdit.addEventListener('click', e => {
        laptopModelEl.value = newLaptopObject.name;
        storageEl.value = newLaptopObject.memory;
        priceEl.value = newLaptopObject.price;

        checkListEl.removeChild(newLiEl);
        buttonAdd.disabled = false;
      });

      buttonOk.addEventListener('click', e => {
        newLiEl.removeChild(buttonEdit);
        newLiEl.removeChild(buttonOk);

        buttonAdd.disabled = false;
        checkListEl.removeChild(newLiEl);
        laptopsList.appendChild(newLiEl);
      });
    }
}
window.addEventListener("load", solve);

// function solve() {
//     const registerEventForm = document.querySelector('form.registerEvent');
//     const previewList = document.querySelector('#preview-list');
//     const eventList = document.querySelector('#event-list');

//     const nextButton = registerEventForm.querySelector('#next-btn');

//     nextButton.addEventListener('click', e => {
//         const email = registerEventForm.querySelector('#email');
//         const event = registerEventForm.querySelector('#event');
//         const location = registerEventForm.querySelector('#location');

//         if (email.value == '' || event.value == '' || location.value == '') return;

//         const newEvent = {
//           email: email.value,
//           event: event.value,
//           location: location.value
//         };

//         const newLiEl = document.createElement('li');
//         newLiEl.classList.add('application');

//         const articleEl = document.createElement('article');
        
//         const emailEl = document.createElement('h4');
//         emailEl.textContent = email.value;
//         articleEl.appendChild(emailEl);

//         const paraEvent = document.createElement('p');
//         paraEvent.textContent = event.value;
//         const titleParaEvent = document.createElement('strong');
//         titleParaEvent.textContent = 'Event:';
//         paraEvent.prepend(document.createElement('br'));
//         paraEvent.prepend(titleParaEvent);
        
//         const paraLocation = document.createElement('p');
//         paraLocation.textContent = location.value;
//         const titleParaLocation = document.createElement('strong');
//         titleParaLocation.textContent = 'Location:';
//         paraLocation.prepend(document.createElement('br'));
//         paraLocation.prepend(titleParaLocation);

//         articleEl.appendChild(paraEvent);
//         articleEl.appendChild(paraLocation);
//         newLiEl.appendChild(articleEl);

//         const buttonEdit = document.createElement('button');
//         buttonEdit.classList.add('action-btn', 'edit');
//         buttonEdit.textContent = 'edit';
//         newLiEl.appendChild(buttonEdit);
        
//         const buttonApply = document.createElement('button');
//         buttonApply.classList.add('action-btn', 'apply');
//         buttonApply.textContent = 'apply';
//         newLiEl.appendChild(buttonApply);
        
//         previewList.appendChild(newLiEl);
        
//         nextButton.disabled = true;
//         registerEventForm.reset();
        
//         buttonEdit.addEventListener('click', e => {
//           previewList.removeChild(newLiEl);
//           email.value = newEvent.email;
//           event.value = newEvent.event;
//           location.value = newEvent.location;
//           nextButton.disabled = false;
//         });

//         buttonApply.addEventListener('click', e => {
//             previewList.removeChild(newLiEl);
//             eventList.appendChild(newLiEl);
//             newLiEl.removeChild(buttonEdit);
//             newLiEl.removeChild(buttonApply);
//             nextButton.disabled = false;
//         })
//     })
// }


function solve() {
  const registerEventForm = document.querySelector('form.registerEvent');
  const previewList = document.querySelector('#preview-list');
  const eventList = document.querySelector('#event-list');
  const nextButton = registerEventForm.querySelector('#next-btn');

  nextButton.addEventListener('click', () => {
      const emailInput = registerEventForm.querySelector('#email');
      const eventInput = registerEventForm.querySelector('#event');
      const locationInput = registerEventForm.querySelector('#location');

      
      if (!emailInput.value || !eventInput.value || !locationInput.value) return;

      const newEvent = {
          email: emailInput.value,
          event: eventInput.value,
          location: locationInput.value
      };

      const newLiEl = document.createElement('li');
      newLiEl.classList.add('application');

      const articleEl = document.createElement('article');

      const emailEl = document.createElement('h4');
      emailEl.textContent = newEvent.email;
      articleEl.appendChild(emailEl);

      const paraEvent = document.createElement('p');
      paraEvent.innerHTML = `<strong>Event:</strong><br>${newEvent.event}`;
      articleEl.appendChild(paraEvent);

      const paraLocation = document.createElement('p');
      paraLocation.innerHTML = `<strong>Location:</strong><br>${newEvent.location}`;
      articleEl.appendChild(paraLocation);

      newLiEl.appendChild(articleEl);

      const buttonEdit = document.createElement('button');
      buttonEdit.classList.add('action-btn', 'edit');
      buttonEdit.textContent = 'Edit';
      newLiEl.appendChild(buttonEdit);

      const buttonApply = document.createElement('button');
      buttonApply.classList.add('action-btn', 'apply');
      buttonApply.textContent = 'Apply';
      newLiEl.appendChild(buttonApply);

      previewList.appendChild(newLiEl);
      nextButton.disabled = true;
      registerEventForm.reset();

      buttonEdit.addEventListener('click', () => {
          emailInput.value = newEvent.email;
          eventInput.value = newEvent.event;
          locationInput.value = newEvent.location;

          previewList.removeChild(newLiEl);
          nextButton.disabled = false;
      });

      buttonApply.addEventListener('click', () => {
          previewList.removeChild(newLiEl);

          newLiEl.removeChild(buttonEdit);
          newLiEl.removeChild(buttonApply);

          eventList.appendChild(newLiEl);
          nextButton.disabled = false;
      });
  });
}
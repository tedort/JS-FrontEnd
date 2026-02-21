window.addEventListener('load', solve);

function solve() {
    const BASE_URL = 'http://localhost:3030/jsonstore/appointments';

    const buttonLoad = document.querySelector('#load-appointments');
    const buttonAdd = document.querySelector('#add-appointment');
    const buttonEdit = document.querySelector('#edit-appointment');
    const listEl = document.querySelector('#appointments-list');

    const carModelEl = document.querySelector('#car-model');
    const serviceEl = document.querySelector('#car-service');
    const dateEl = document.querySelector('#date');

    buttonAdd.addEventListener('click', e => {

        if (carModelEl.value == '' || serviceEl.value == '' || dateEl.value == '' ) return;

        const newAppointment = {
            model: carModelEl.value,
            service: serviceEl.value,
            date: dateEl.value
        }

        fetch(BASE_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newAppointment)
        })
            .then(response => response.json())
            .then(() => {
                refreshAppointments();
            })
            .catch(error => console.error(error));
    });

    buttonEdit.addEventListener('click', e => {
        const editedAppointment = {
            model: carModelEl.value,
            service: serviceEl.value,
            date: dateEl.value
        }

        const appointmentId = buttonEdit.dataset.id;

        fetch(BASE_URL + `/${appointmentId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json'},
            body: JSON.stringify(editedAppointment)
        })
            .then(response => response.json())
            .then(() => {
                refreshAppointments();
                buttonAdd.disabled = false;
                buttonEdit.disabled = true;
                carModelEl.value = '';
                serviceEl.value = '';
                dateEl.value = '';
            })
            .catch(error => console.error(error));
    });

    buttonLoad.addEventListener('click', e => {

        refreshAppointments();
    });

    function refreshAppointments() {
        while (listEl.firstChild) {
            listEl.firstChild.remove();
        }

        fetch(BASE_URL)
            .then(response => response.json())
            .then(result => {
                const values = Object.values(result);
                values.forEach(element => {
                    addAppointment(element);
                });
            })
            .catch(error => console.error(error));
    }

    function addAppointment(appointment) {
        const newLiEl = document.createElement('li');
        newLiEl.classList.add('appointment');

        const newCarModelEl = document.createElement('h2');
        newCarModelEl.textContent = appointment.model;
        
        const newDateEl = document.createElement('h3');
        newDateEl.textContent = appointment.date;

        const newServiceEl = document.createElement('h3');
        newServiceEl.textContent = appointment.service;

        const buttonsDiv = document.createElement('div');
        buttonsDiv.classList.add('buttons-appointment');

        const buttonChange = document.createElement('button');
        buttonChange.classList.add('change-btn');
        buttonChange.textContent = 'Change';

        const buttonDelete = document.createElement('button');
        buttonDelete.classList.add('delete-btn');
        buttonDelete.textContent = 'Delete';

        buttonsDiv.appendChild(buttonChange);
        buttonsDiv.appendChild(buttonDelete);

        newLiEl.appendChild(newCarModelEl);
        newLiEl.appendChild(newDateEl);
        newLiEl.appendChild(newServiceEl);
        newLiEl.appendChild(buttonsDiv);

        listEl.appendChild(newLiEl);

        carModelEl.value = '';
        serviceEl.value = '';
        dateEl.value = '';

        buttonChange.addEventListener('click', e => {
            listEl.removeChild(newLiEl);

            carModelEl.value = appointment.model;
            serviceEl.value = appointment.service;
            dateEl.value = appointment.date;

            buttonAdd.disabled = true;
            buttonEdit.disabled = false;

            buttonEdit.dataset.id = appointment._id;
        });

        buttonDelete.addEventListener('click', e => {
            fetch(BASE_URL + `/${appointment._id}`, {
                method: 'DELETE'
            })
                .then(response => response.json())
                .then(() => refreshAppointments())
                .catch(error => console.error(error))
        });
    }
}
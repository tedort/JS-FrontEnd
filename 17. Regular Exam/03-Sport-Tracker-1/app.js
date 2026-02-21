document.addEventListener('DOMContentLoaded', solve);

function solve() {
    const BASE_URL = 'http://localhost:3030/jsonstore/workout/';

    const addWorkoutButton = document.querySelector('#add-workout');
    const editWorkoutButton = document.querySelector('#edit-workout');
    const loadWorkoutButton = document.querySelector('#load-workout');
    const allWorkouts = document.querySelector('#list');

    let editId = null;

    addWorkoutButton.addEventListener('click', e => {
        e.preventDefault();
    
        const workoutValue = document.querySelector('#workout').value;
        const locationValue = document.querySelector('#location').value;
        const dateValue = document.querySelector('#date').value;

        if (workoutValue == '' || locationValue == '' || dateValue == '') return;

        const newWorkout = {
            workout: workoutValue,
            location: locationValue,
            date: dateValue
        };

        fetch(BASE_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newWorkout)
        })
            .then(response => response.json())
            .then(() => refreshWorkouts())
            .catch(error => console.error(error));

        clearFormFields();
    });

    loadWorkoutButton.addEventListener('click', e => {
        e.preventDefault();
        refreshWorkouts();
    });

    function refreshWorkouts() {
        const workouts = document.querySelectorAll('.container');
        workouts.forEach(workout => {
            allWorkouts.removeChild(workout);
        });
        extractWorkouts();
    }

    function extractWorkouts() {
        fetch(BASE_URL)
            .then(response => response.json())
            .then(result => {
                const values = Object.values(result);
                values.forEach(value => {
                    listWorkout(value);
                });
            })
            .catch(error => console.error(error));
    }

    function listWorkout(workoutObject) {

        const newWorkout = document.createElement('div');
        newWorkout.classList.add('container');

        const titleElement = document.createElement('h2');
        titleElement.textContent = workoutObject.workout;
        newWorkout.appendChild(titleElement);

        const dateElement = document.createElement('h3');
        dateElement.textContent = workoutObject.date;
        newWorkout.appendChild(dateElement);

        const locationElement = document.createElement('h3');
        locationElement.setAttribute('id', 'location');
        locationElement.textContent = workoutObject.location;
        newWorkout.appendChild(locationElement);

        const divButtons = document.createElement('div');
        divButtons.setAttribute('id', 'buttons-container');

        const changeButton = document.createElement('button');
        changeButton.classList.add('change-btn');
        changeButton.textContent = 'Change';
        divButtons.appendChild(changeButton);
        
        const deleteButton = document.createElement('button');
        deleteButton.classList.add('delete-btn');
        deleteButton.textContent = 'Done';
        divButtons.appendChild(deleteButton);

        newWorkout.appendChild(divButtons);
        allWorkouts.appendChild(newWorkout);

        changeButton.addEventListener('click', e => {
            e.preventDefault();

            addWorkoutButton.disabled = true;
            editWorkoutButton.disabled = false;

            editId = workoutObject._id;

            const workoutValue = document.querySelector('#workout');
            const locationValue = document.querySelector('#location');
            const dateValue = document.querySelector('#date');

            workoutValue.value = workoutObject.workout;
            locationValue.value = workoutObject.location;
            dateValue.value = workoutObject.date;
        });

        deleteButton.addEventListener('click', e => {

            fetch(BASE_URL + `${workoutObject._id}`, {
                method: 'DELETE',
            })
                .then(response => response.json())
                .then(() => refreshWorkouts())
                .catch(error => console.error(error));
        });

        editWorkoutButton.addEventListener('click', e => {
            e.preventDefault();
    
            if (!editId) return;
    
            const workoutValue = document.querySelector('#workout').value;
            const locationValue = document.querySelector('#location').value;
            const dateValue = document.querySelector('#date').value;

            if (workoutValue == '' || locationValue == '' || dateValue == '') return;
    
            const updatedWorkout = {
                workout: workoutValue,
                location: locationValue,
                date: dateValue
            };
    
            fetch(BASE_URL + `${editId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedWorkout)
            })
                .then(response => response.json())
                .then(() => {
                    editId = null;
                    addWorkoutButton.disabled = false;
                    editWorkoutButton.disabled = true;
                    refreshWorkouts();
                })
                .catch(error => console.error(error));
    
            clearFormFields();
        });

        function clearFormFields() {
            document.querySelector('#workout').value = '';
            document.querySelector('#location').value = '';
            document.querySelector('#date').value = '';
        }
    }
}
document.addEventListener('DOMContentLoaded', solve);

function solve() {
    const BASE_URL = 'http://localhost:3030/jsonstore/workout/';

    const formWorkout = document.querySelector('form');
    const addWorkoutButton = document.querySelector('#add-workout');
    const editWorkoutButton = document.querySelector('#edit-workout');
    const loadWorkoutButton = document.querySelector('#load-workout');
    const allWorkouts = document.querySelector('#list');

    addWorkoutButton.addEventListener('click', e => {
        const workoutValue = document.querySelector('#workout').value;
        const locationValue = document.querySelector('#location').value;
        const dateValue = document.querySelector('#date').value;

        const newWorkout = {
            workout: workoutValue,
            location: locationValue,
            date: dateValue
        };

        listWorkout(newWorkout);
    });

    loadWorkoutButton.addEventListener('click', e => {

        const workouts = document.querySelectorAll('.container');

        workouts.forEach(workout => {
            allWorkouts.removeChild(workout);
        })

        refreshWorkouts();
    });

    function refreshWorkouts() {
        fetch(BASE_URL)
            .then(response => response.json())
            .then(result => {
                console.log(result);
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
    }
}
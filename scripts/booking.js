var dailyRate = 35; // default daily rate
var dayCounter = 0; // counter for selected days

var dayButtons = document.querySelectorAll('.day-selector li');
var fullButton = document.getElementById('full');
var halfButton = document.getElementById('half');
var clearButton = document.getElementById('clear-button');
var costOutput = document.getElementById('calculated-cost');

function updateCost() {
    costOutput.innerHTML = dailyRate * dayCounter;
}

function handleDayClick(event) {
    var clickedDay = event.target;
    if (!clickedDay.classList.contains('clicked')) {
        clickedDay.classList.add('clicked');
        dayCounter++;
        updateCost();
    }
}

function clearDays() {
    dayButtons.forEach(function (day) {
        day.classList.remove('clicked');
    });
    dayCounter = 0;
    updateCost();
}

function selectFullDay() {
    dailyRate = 35;
    fullButton.classList.add('clicked');
    halfButton.classList.remove('clicked');
    updateCost();
}

function selectHalfDay() {
    dailyRate = 20;
    halfButton.classList.add('clicked');
    fullButton.classList.remove('clicked');
    updateCost();
}

dayButtons.forEach(function (day) {
    day.addEventListener('click', handleDayClick);
});

fullButton.addEventListener('click', selectFullDay);
halfButton.addEventListener('click', selectHalfDay);
clearButton.addEventListener('click', clearDays);

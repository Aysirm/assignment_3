const days = document.querySelectorAll(".day-selector li");
const fullRateBtn = document.getElementById("full");
const halfRateBtn = document.getElementById("half");
const totalText = document.getElementById("calculated-cost");
const clearBtn = document.getElementById("clear-button");

let selectedDays = 0;
let rate = 90;


/********* colour change days of week *********/
// when the day buttons are clicked, we will apply the "clicked" class to that element, and update any other relevant variables. Then, we can recalculate the total cost.
// added challenge: don't update the dayCounter if the same day is clicked more than once. hint: .classList.contains() might be helpful here!





/********* clear days *********/
// when the clear-button is clicked, the "clicked" class is removed from all days, any other relevant variables are reset, and the calculated cost is set to 0.
days.forEach(day => {
  day.addEventListener("click", () => {
    if (day.classList.contains("clicked")) {
      day.classList.remove("clicked");
      selectedDays--;
    } else {
      day.classList.add("clicked");
      selectedDays++;
    }
    updateTotal();
  });
});





/********* change rate *********/
fullRateBtn.addEventListener("click", () => {
  rate = 90;
  fullRateBtn.classList.add("clicked");
  halfRateBtn.classList.remove("clicked");
  updateTotal();
});

halfRateBtn.addEventListener("click", () => {
  rate = 50;
  halfRateBtn.classList.add("clicked");
  fullRateBtn.classList.remove("clicked");
  updateTotal();
});



/********* calculate *********/
// when a calculation is needed, set the innerHTML of the calculated-cost element to the appropriate value
clearBtn.addEventListener("click", () => {
  days.forEach(day => day.classList.remove("clicked"));
  selectedDays = 0;
  updateTotal();
});

function updateTotal() {
  const total = selectedDays * rate;
  totalText.textContent = total;
}

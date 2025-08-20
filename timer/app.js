
//set a timer for 30 seconds using JavaScript using getseconds() method
// This code sets a timer that counts down from 30 seconds and updates the HTML element with the ID "timer" every second.


let timeLeft = 30; // Set the timer for 30 seconds
const timerElement = document.getElementById("timer");
let i = setInterval(() =>
    {
        timeLeft--; // Decrement the timer by 1 second each time the interval
        timerElement.textContent = timeLeft; 
           if (timeLeft <= 0) {
        clearInterval(i);
        timerElement.textContent = "Time's up!";
    }// Update the HTML element with the current time left
        },
    1000) // The interval is set to 1000 milliseconds (1 second)    
const btns = document.querySelectorAll("button");
const timerOutput = document.querySelector("#timer");
const seconds = 60;
const minutes = Math.pow(seconds, 2);
var currentMinutes = minutes;
var currentSeconds = seconds;
var timeInterval;

function initAll() {
    timerOutput.classList.remove("last-minute");
    timerOutput.innerHTML = "60:00";
    currentMinutes = minutes;
    currentSeconds = seconds;
}

function pauseTimer() {
    clearInterval(timeInterval, 1000);
}

function updateTimer() {
    timeInterval = setInterval(function() {
        let minuteString;
        let secondString;
        currentSeconds--;

        if (currentSeconds < 1) {
            currentMinutes = currentMinutes - 1;
            currentSeconds = seconds;
        }

        if (currentMinutes === minutes) {
            currentMinutes = Math.floor((currentMinutes - seconds) / 60);
        } else if (currentMinutes < 1 && currentSeconds < seconds) {
            timerOutput.classList.add("last-minute");
        } else if (currentMinutes < 0) {
            timerOutput.innerHTML = "00:00";
            currentMinutes = 0;
            currentSeconds = 0;
            pauseTimer();
        } 

        // console.log("Minutes: " + currentMinutes + ", Seconds: " + currentSeconds);

        if (currentSeconds === seconds) {
            minuteString = String(currentMinutes).padStart(2, "0");
            secondString = "00";
        } else {
            minuteString = String(currentMinutes).padStart(2, "0");
            secondString = String(currentSeconds).padStart(2, "0");
        }
        
        let timeString = `${minuteString}:${secondString}`;
        timerOutput.innerHTML = timeString;
    }, 1000); 
}

for (let i=0; i<btns.length; i++) {
    btns[i].addEventListener("click", function() {
        if (document.activeElement === btns[0]) {
            console.log("start");
            // initAll();
            updateTimer();
        } else if (document.activeElement === btns[1]) {
            console.log("pause");
            pauseTimer();
        } else {
            console.log("reset");
            console.log(currentMinutes);
            initAll();
            updateTimer();
        }
    });
}
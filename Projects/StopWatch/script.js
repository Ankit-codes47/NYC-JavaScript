let hrs = document.querySelector("#hrs");
let mins = document.querySelector("#mins");
let seconds = document.querySelector("#secs");
let ms = document.querySelector("#milisecs");

let startBtn = document.querySelector("#startBtn");
let stopBtn = document.querySelector("#stopBtn");
let resetBtn = document.querySelector("#resetBtn");

let hoursTime = 0;
let minutesTime = 0;
let secondsTime = 0;
let miliSecondsTime = 0;

let interval;

startBtn.addEventListener("click", () => {
  interval = setInterval(() => {
    miliSecondsTime += 10;
    ms.textContent = miliSecondsTime;
    if (miliSecondsTime === 1000) {
      miliSecondsTime = 0;
      if (secondsTime === 60) {
        secondsTime = 0;
        if (minutesTime === 60) {
          minutesTime = 0;
          if (hoursTime === 12) {
            hoursTime = 0;
          }
          hoursTime++;
          hrs.textContent = hoursTime;
        }
        minutesTime++;
        mins.textContent = minutesTime;
      }
      secondsTime++;
      seconds.textContent = secondsTime;
    }
  }, 10);
  startBtn.disabled = true;
});

stopBtn.addEventListener("click", () => {
  clearInterval(interval);
  startBtn.disabled = false;
});

resetBtn.addEventListener("click", () => {
  hoursTime = 0;
  minutesTime = 0;
  secondsTime = 0;
  miliSecondsTime = 0;

  ms.textContent = "00";
  mins.textContent = "00";
  seconds.textContent = "00";
  hrs.textContent = "00";
});

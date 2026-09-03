/* =========================================================
   VITALISREALM
   CALCULATOR PAGE JAVASCRIPT
   ========================================================= */


/* =========================================================
   1. GET ELEMENTS
   ========================================================= */

const calculatorWorkspace =
    document.getElementById("calculatorWorkspace");

const workspaceTitle =
    document.getElementById("workspaceTitle");

const closeCalculator =
    document.getElementById("closeCalculator");

const calculatorButtons =
    document.querySelectorAll(".open-calculator");

const calculatorPanels =
    document.querySelectorAll(".calculator-panel");


/* =========================================================
   2. CALCULATOR PANEL NAMES
   ========================================================= */

const calculatorTitles = {
    hydration: "Hydration Guide",
    "heart-rate": "Heart Rate Zones",
    pace: "Running Pace Calculator",
    timer: "Workout Timer",
    converter: "Unit Converter",
    "bmi-bmr": "BMI & BMR"
};


/* =========================================================
   3. OPEN CALCULATOR
   ========================================================= */

calculatorButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const calculatorName =
            button.dataset.calculator;

        openCalculator(calculatorName);

    });

});


function openCalculator(calculatorName) {

    /* Hide every calculator panel */

    calculatorPanels.forEach(function (panel) {

        panel.classList.remove("active");

    });


    /* Find the selected panel */

    const panelMap = {

        hydration: "hydrationPanel",

        "heart-rate": "heartRatePanel",

        pace: "pacePanel",

        timer: "timerPanel",

        converter: "converterPanel",

        "bmi-bmr": "bmiBmrPanel"

    };


    const selectedPanel =
        document.getElementById(panelMap[calculatorName]);


    if (!selectedPanel) {
        return;
    }


    /* Show selected panel */

    selectedPanel.classList.add("active");


    /* Change workspace title */

    workspaceTitle.textContent =
        calculatorTitles[calculatorName] || "Calculator";


    /* Show workspace */

    calculatorWorkspace.classList.add("open");


    /* Move user to calculator */

    setTimeout(function () {

        calculatorWorkspace.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }, 100);

}


/* =========================================================
   4. CLOSE CALCULATOR
   ========================================================= */

closeCalculator.addEventListener("click", function () {

    calculatorWorkspace.classList.remove("open");


    calculatorPanels.forEach(function (panel) {

        panel.classList.remove("active");

    });

});


/* =========================================================
   5. HEART RATE ZONES
   ========================================================= */

const heartAge =
    document.getElementById("heartAge");

const calculateHeartRate =
    document.getElementById("calculateHeartRate");

const heartRateResult =
    document.getElementById("heartRateResult");


calculateHeartRate.addEventListener("click", function () {

    const age =
        Number(heartAge.value);


    if (!age || age <= 0) {

        heartRateResult.innerHTML =
            "<strong>Please enter a valid age.</strong>";

        return;
    }


    /*
       Educational estimate:

       Maximum heart rate ≈ 220 - age

       Zones are presented as approximate intensity ranges.
    */

    const maxHeartRate =
        220 - age;


    const zone1Low =
        Math.round(maxHeartRate * 0.50);

    const zone1High =
        Math.round(maxHeartRate * 0.60);


    const zone2Low =
        Math.round(maxHeartRate * 0.60);

    const zone2High =
        Math.round(maxHeartRate * 0.70);


    const zone3Low =
        Math.round(maxHeartRate * 0.70);

    const zone3High =
        Math.round(maxHeartRate * 0.80);


    const zone4Low =
        Math.round(maxHeartRate * 0.80);

    const zone4High =
        Math.round(maxHeartRate * 0.90);


    const zone5Low =
        Math.round(maxHeartRate * 0.90);

    const zone5High =
        Math.round(maxHeartRate * 1.00);


    heartRateResult.innerHTML = `

        <strong>
            Estimated maximum heart rate:
            ${maxHeartRate} bpm
        </strong>

        <br><br>

        <strong>Zone 1:</strong>
        ${zone1Low}–${zone1High} bpm

        <br>

        <strong>Zone 2:</strong>
        ${zone2Low}–${zone2High} bpm

        <br>

        <strong>Zone 3:</strong>
        ${zone3Low}–${zone3High} bpm

        <br>

        <strong>Zone 4:</strong>
        ${zone4Low}–${zone4High} bpm

        <br>

        <strong>Zone 5:</strong>
        ${zone5Low}–${zone5High} bpm

        <br><br>

        <small>
            These are approximate educational zones,
            not a medical assessment.
        </small>

    `;

});


/* =========================================================
   6. RUNNING PACE CALCULATOR
   ========================================================= */

const paceDistance =
    document.getElementById("paceDistance");

const paceUnit =
    document.getElementById("paceUnit");

const paceMinutes =
    document.getElementById("paceMinutes");

const calculatePace =
    document.getElementById("calculatePace");

const paceResult =
    document.getElementById("paceResult");


calculatePace.addEventListener("click", function () {

    const distance =
        Number(paceDistance.value);

    const time =
        Number(paceMinutes.value);

    const unit =
        paceUnit.value;


    if (
        !distance ||
        distance <= 0 ||
        !time ||
        time <= 0
    ) {

        paceResult.innerHTML =
            "<strong>Please enter a valid distance and time.</strong>";

        return;
    }


    /* Pace in minutes per selected distance unit */

    const pace =
        time / distance;


    const paceWholeMinutes =
        Math.floor(pace);


    const paceSeconds =
        Math.round((pace - paceWholeMinutes) * 60);


    /*
       Correct rounding case:

       5:60 becomes 6:00
    */

    let finalMinutes =
        paceWholeMinutes;

    let finalSeconds =
        paceSeconds;


    if (finalSeconds >= 60) {

        finalMinutes += 1;

        finalSeconds = 0;

    }


    const formattedSeconds =
        String(finalSeconds).padStart(2, "0");


    /* Calculate average speed */

    let speed;


    if (unit === "km") {

        speed =
            distance / (time / 60);

    } else {

        speed =
            distance / (time / 60);

    }


    const speedUnit =
        unit === "km"
            ? "km/h"
            : "mph";


    paceResult.innerHTML = `

        <strong>
            Pace:
            ${finalMinutes}:${formattedSeconds}
            min/${unit === "km" ? "km" : "mile"}
        </strong>

        <br><br>

        <strong>
            Average speed:
            ${speed.toFixed(2)} ${speedUnit}
        </strong>

    `;

});


/* =========================================================
   TIMER SOUND
   ========================================================= */

const timerSound =
    document.getElementById("timerSound");


function playTimerSound() {

    timerSound.currentTime = 0;

    timerSound.play();

}


/* =========================================================
   7. WORKOUT TIMER
   ========================================================= */

const workTime =
    document.getElementById("workTime");

const restTime =
    document.getElementById("restTime");

const roundCount =
    document.getElementById("roundCount");

const startTimer =
    document.getElementById("startTimer");

const pauseTimer =
    document.getElementById("pauseTimer");

const resetTimer =
    document.getElementById("resetTimer");

const timerMinutes =
    document.getElementById("timerMinutes");

const timerSeconds =
    document.getElementById("timerSeconds");

const timerStatus =
    document.getElementById("timerStatus");


let timerInterval = null;

let timerRunning = false;

let timerPhase = "work";

let currentRound = 1;

let remainingSeconds = 30;


/* =========================================================
   8. TIMER DISPLAY
   ========================================================= */

function updateTimerDisplay() {

    const minutes =
        Math.floor(remainingSeconds / 60);

    const seconds =
        remainingSeconds % 60;


    timerMinutes.textContent =
        String(minutes).padStart(2, "0");

    timerSeconds.textContent =
        String(seconds).padStart(2, "0");

}


/* =========================================================
   9. TIMER SETTINGS
   ========================================================= */

function readTimerSettings() {

    const work =
        Number(workTime.value);

    const rest =
        Number(restTime.value);

    const rounds =
        Number(roundCount.value);


    if (!work || work <= 0) {

        timerStatus.textContent =
            "Enter a valid work time.";

        return false;
    }


    if (rest < 0 || Number.isNaN(rest)) {

        timerStatus.textContent =
            "Enter a valid rest time.";

        return false;
    }


    if (!rounds || rounds <= 0) {

        timerStatus.textContent =
            "Enter a valid number of rounds.";

        return false;
    }


    return true;

}


/* =========================================================
   10. START TIMER
   ========================================================= */

startTimer.addEventListener("click", function () {

    if (timerRunning) {
        return;
    }


    if (!readTimerSettings()) {
        return;
    }


    /*
       If the timer has never started,
       initialize it using the work time.
    */

    if (
        currentRound === 1 &&
        timerPhase === "work" &&
        remainingSeconds === 30
    ) {

        remainingSeconds =
            Number(workTime.value);

    }


    timerRunning = true;


    timerStatus.textContent =
        `WORK — Round ${currentRound} of ${roundCount.value}`;


    updateTimerDisplay();


    timerInterval =
        setInterval(function () {

            if (remainingSeconds > 0) {

                remainingSeconds--;

                updateTimerDisplay();

                if (remainingSeconds === 0) {

                    playTimerSound();

                }

            return;

            }


            moveToNextTimerPhase();

        }, 1000);

});


/* =========================================================
   11. NEXT TIMER PHASE
   ========================================================= */

function moveToNextTimerPhase() {

    const work =
        Number(workTime.value);

    const rest =
        Number(restTime.value);

    const rounds =
        Number(roundCount.value);


    if (timerPhase === "work") {

        /*
           If there is a rest period,
           move into rest.
        */

        if (rest > 0) {

            timerPhase = "rest";

            remainingSeconds = rest;

            timerStatus.textContent =
                `REST — Round ${currentRound} of ${rounds}`;

            updateTimerDisplay();

            return;

        }


        /*
           No rest period.
           Move directly to the next round.
        */

        moveToNextRound();

        return;

    }


    if (timerPhase === "rest") {

        moveToNextRound();

    }

}


/* =========================================================
   12. NEXT ROUND
   ========================================================= */

function moveToNextRound() {

    const rounds =
        Number(roundCount.value);

    const work =
        Number(workTime.value);


    if (currentRound >= rounds) {

        clearInterval(timerInterval);

        timerInterval = null;

        timerRunning = false;

        timerPhase = "work";

        currentRound = 1;

        remainingSeconds = work;

        timerStatus.textContent =
            "Complete!";

        updateTimerDisplay();

        return;

    }


    currentRound++;

    timerPhase = "work";

    remainingSeconds = work;

    timerStatus.textContent =
        `WORK — Round ${currentRound} of ${rounds}`;

    updateTimerDisplay();

}


/* =========================================================
   13. PAUSE TIMER
   ========================================================= */

pauseTimer.addEventListener("click", function () {

    if (!timerRunning) {
        return;
    }


    clearInterval(timerInterval);

    timerInterval = null;

    timerRunning = false;

    timerStatus.textContent =
        "Paused";

});


/* =========================================================
   14. RESET TIMER
   ========================================================= */

resetTimer.addEventListener("click", function () {

    clearInterval(timerInterval);

    timerInterval = null;

    timerRunning = false;

    timerPhase = "work";

    currentRound = 1;


    const work =
        Number(workTime.value);


    remainingSeconds =
        work > 0 ? work : 30;


    timerStatus.textContent =
        "Ready";


    updateTimerDisplay();

});


/* =========================================================
   15. UPDATE TIMER WHEN WORK TIME CHANGES
   ========================================================= */

workTime.addEventListener("input", function () {

    if (!timerRunning && currentRound === 1) {

        const value =
            Number(workTime.value);


        if (value > 0) {

            remainingSeconds =
                value;

            updateTimerDisplay();

        }

    }

});


/* =========================================================
   16. UNIT CONVERTER
   ========================================================= */

const converterValue =
    document.getElementById("converterValue");

const conversionType =
    document.getElementById("conversionType");

const convertUnits =
    document.getElementById("convertUnits");

const converterResult =
    document.getElementById("converterResult");


convertUnits.addEventListener("click", function () {

    const value =
        Number(converterValue.value);

    const conversion =
        conversionType.value;


    if (
        Number.isNaN(value) ||
        converterValue.value === ""
    ) {

        converterResult.innerHTML =
            "<strong>Please enter a value to convert.</strong>";

        return;
    }


    let result;

    let unit;


    switch (conversion) {


        case "km-miles":

            result =
                value * 0.621371;

            unit =
                "miles";

            break;


        case "miles-km":

            result =
                value * 1.609344;

            unit =
                "km";

            break;


        case "kg-lb":

            result =
                value * 2.2046226218;

            unit =
                "lb";

            break;


        case "lb-kg":

            result =
                value * 0.45359237;

            unit =
                "kg";

            break;


        case "m-cm":

            result =
                value * 100;

            unit =
                "cm";

            break;


        case "cm-m":

            result =
                value / 100;

            unit =
                "m";

            break;


        case "l-ml":

            result =
                value * 1000;

            unit =
                "ml";

            break;


        case "ml-l":

            result =
                value / 1000;

            unit =
                "L";

            break;


        default:

            result =
                value;

            unit =
                "";

    }


    converterResult.innerHTML = `

        <strong>
            Result:
            ${formatNumber(result)}
            ${unit}
        </strong>

    `;

});


/* =========================================================
   17. NUMBER FORMATTER
   ========================================================= */

function formatNumber(number) {

    if (Number.isInteger(number)) {

        return number.toLocaleString();

    }


    return number.toLocaleString(
        undefined,
        {
            maximumFractionDigits: 4
        }
    );

}


/* =========================================================
   18. BMI CALCULATOR
   ========================================================= */

const bmiWeight =
    document.getElementById("bmiWeight");

const bmiHeight =
    document.getElementById("bmiHeight");

const calculateBmi =
    document.getElementById("calculateBmi");

const bmiResult =
    document.getElementById("bmiResult");


calculateBmi.addEventListener("click", function () {

    const weight =
        Number(bmiWeight.value);

    const heightCm =
        Number(bmiHeight.value);


    if (
        !weight ||
        weight <= 0 ||
        !heightCm ||
        heightCm <= 0
    ) {

        bmiResult.innerHTML =
            "<strong>Please enter a valid mass and height.</strong>";

        return;
    }


    const heightMetres =
        heightCm / 100;


    const bmi =
        weight /
        (heightMetres * heightMetres);


    bmiResult.innerHTML = `

        <strong>
            BMI estimate:
            ${bmi.toFixed(1)}
        </strong>

        <br><br>

        <small>
            BMI is a general screening measure and does not
            describe every aspect of a person's health or fitness.
        </small>

    `;

});


/* =========================================================
   19. HYDRATION GUIDE
   ========================================================= */

const hydrationButtons =
    document.querySelectorAll(
        ".hydration-options button"
    );


hydrationButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const activity =
            button.textContent.trim();


        const infoBox =
            document.querySelector(
                "#hydrationPanel .info-box"
            );


        if (!infoBox) {
            return;
        }


        let message;


        if (activity === "Low Activity") {

            message = `

                <strong>Low Activity</strong>

                <p>
                    Keep fluids available throughout the day
                    and drink regularly, especially when you
                    feel thirsty.
                </p>

            `;

        }


        else if (
            activity === "Moderate Activity"
        ) {

            message = `

                <strong>Moderate Activity</strong>

                <p>
                    Regular activity can increase fluid needs.
                    Drink before, during and after activity
                    according to thirst and conditions.
                </p>

            `;

        }


        else {

            message = `

                <strong>High Activity</strong>

                <p>
                    Longer or harder exercise can increase
                    fluid losses, particularly in hot weather.
                    Pay attention to thirst and your body's
                    signals and replace fluids appropriately.
                </p>

            `;

        }


        infoBox.innerHTML =
            message;

    });

});


/* =========================================================
   20. INITIAL TIMER STATE
   ========================================================= */

(function initializeTimer() {

    const work =
        Number(workTime.value);


    if (work > 0) {

        remainingSeconds =
            work;

    } else {

        remainingSeconds =
            30;

    }


    updateTimerDisplay();

})();


/* =========================================================
   21. PREVENT ENTER KEY FROM CAUSING UNEXPECTED ACTIONS
   ========================================================= */

document.querySelectorAll(
    ".calculator-workspace input"
).forEach(function (input) {

    input.addEventListener(
        "keydown",
        function (event) {

            if (event.key === "Enter") {

                event.preventDefault();

            }

        }
    );

});

/* =====================================
   CALCULATOR POPUP
===================================== */

const calculatorWidget =
    document.querySelector(".calculator-widget");

const calculatorOpenBtn =
    document.getElementById("calculatorOpenBtn");

const calculatorCloseBtn =
    document.getElementById("calculatorCloseBtn");


calculatorOpenBtn.addEventListener("click", () => {

    calculatorWidget.classList.add("active");

});


calculatorCloseBtn.addEventListener("click", () => {

    calculatorWidget.classList.remove("active");

});


/* =====================================
   CALCULATOR LOGIC
===================================== */

let currentNumber = "";
let previousNumber = "";
let operator = null;


const currentDisplay =
    document.getElementById("current");

const previousDisplay =
    document.getElementById("previous");


function appendNumber(number) {

    // Prevent multiple decimal points
    if (
        number === "." &&
        currentNumber.includes(".")
    ) {
        return;
    }

    // Prevent numbers such as 0007
    if (
        currentNumber === "0" &&
        number !== "."
    ) {
        currentNumber = "";
    }

    currentNumber += number;

    updateDisplay();
}


function chooseOperator(selectedOperator) {

    if (
        currentNumber === "" &&
        previousNumber === ""
    ) {
        return;
    }

    if (
        currentNumber !== "" &&
        previousNumber !== ""
    ) {
        calculate();
    }

    if (currentNumber !== "") {

        previousNumber = currentNumber;

        currentNumber = "";
    }

    operator = selectedOperator;

    previousDisplay.textContent =
        previousNumber +
        " " +
        getOperatorSymbol(operator);

}


function calculate() {

    if (
        previousNumber === "" ||
        currentNumber === "" ||
        operator === null
    ) {
        return;
    }

    const firstNumber =
        parseFloat(previousNumber);

    const secondNumber =
        parseFloat(currentNumber);

    let result;


    switch (operator) {

        case "+":
            result =
                firstNumber + secondNumber;
            break;


        case "-":
            result =
                firstNumber - secondNumber;
            break;


        case "*":
            result =
                firstNumber * secondNumber;
            break;


        case "/":

            if (secondNumber === 0) {

                currentDisplay.textContent =
                    "Error";

                previousDisplay.textContent =
                    "Cannot divide by 0";

                currentNumber = "";
                previousNumber = "";
                operator = null;

                return;
            }

            result =
                firstNumber / secondNumber;

            break;


        case "^":

            result =
                Math.pow(
                    firstNumber,
                    secondNumber
                );

            break;


        default:
            return;
    }


    currentNumber =
        result.toString();

    previousNumber = "";

    operator = null;

    previousDisplay.textContent = "";

    updateDisplay();
}


function clearCalculator() {

    currentNumber = "";

    previousNumber = "";

    operator = null;

    previousDisplay.textContent = "";

    currentDisplay.textContent = "0";
}


function deleteNumber() {

    currentNumber =
        currentNumber.slice(0, -1);

    updateDisplay();
}


function getOperatorSymbol(operator) {

    switch (operator) {

        case "+":
            return "+";

        case "-":
            return "−";

        case "*":
            return "×";

        case "/":
            return "÷";

        case "^":
            return "xʸ";

        default:
            return operator;
    }
}


function updateDisplay() {

    currentDisplay.textContent =
        currentNumber === ""
            ? "0"
            : currentNumber;
}


/* =========================================================
   22. FINISHED
   ========================================================= */

console.log(
    "VitalisRealm Calculator JavaScript loaded successfully."
);


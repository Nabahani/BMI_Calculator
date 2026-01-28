const bmiResult = document.getElementById("bmi-result");
const weightConditionEL = document.getElementById("weight-condition");
const btnEL = document.getElementById("btn");



btnEL.addEventListener("click", calculateBMI);

function calculateBMI() {
    const heightValue = document.getElementById("height").value / 100;
    const widthValue = document.getElementById("width").value;
    const bmiValue = widthValue / (heightValue * heightValue);

    bmiResult.value = bmiValue;
    if (bmiValue < 18.5) {
        weightConditionEL.innerText = "Under Weight";
    } else if (bmiValue >= 18.5 && bmiValue <= 24.9) {
        weightConditionEL.innerText = "Normal Weight";
    } else if (bmiValue >= 25 && bmiValue <= 29.9) {
        weightConditionEL.innerText = "Overweight";
    } else if (bmiValue >= 30) {
        weightConditionEL.innerText = "Obesity";
    }
}
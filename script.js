const display = document.querySelector(".display");
const questionDisplay = document.querySelector(".question-display");
const buttons = document.querySelectorAll("button");

let equation = ""; // Stores the full equation
let result = "";   // Stores the result

const calculate = (btnValue) => {
  switch (btnValue) {
    case "=":
      try {
        questionDisplay.value = equation;
        // Replace % with /100 for percentage calculation
        result = eval(equation.replace(/%/g, "/100"));
        display.value = result;
        equation = result.toString(); // Allow chaining calculations
      } catch {
        display.value = "Error";
        equation = "";
      }
      break;

    case "AC":
      equation = "";
      result = "";
      display.value = "";
      questionDisplay.value = "";
      break;

    case "DEL":
      equation = equation.slice(0, -1);
      display.value = equation;
      break;

    default:
      equation += btnValue;
      display.value = equation;
      break;
  }
};

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    calculate(button.dataset.value);
  });
});
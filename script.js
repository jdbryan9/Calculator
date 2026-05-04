const display = document.querySelector("#display");
const numberButtons = document.querySelectorAll("[data-number]");
const operationButtons = document.querySelectorAll("[data-operation]");
const equalsButton = document.querySelector("[data-equals]");
const clearButton = document.querySelector("[data-clear]");
const deleteButton = document.querySelector("[data-delete]");

let currentValue = "0";
let savedValue = null;
let selectedOperation = null;
let shouldResetDisplay = false;

function updateDisplay() {
  display.value = currentValue;
}

function inputNumber(value) {
  if (value === "." && currentValue.includes(".")) {
    return;
  }

  if (currentValue === "0" || shouldResetDisplay) {
    currentValue = value === "." ? "0." : value;
    shouldResetDisplay = false;
  } else {
    currentValue += value;
  }

  updateDisplay();
}

function calculate() {
  const firstNumber = Number(savedValue);
  const secondNumber = Number(currentValue);

  if (!Number.isFinite(firstNumber) || !Number.isFinite(secondNumber)) {
    return;
  }

  currentValue =
    selectedOperation === "subtract"
      ? String(firstNumber - secondNumber)
      : String(firstNumber + secondNumber);
  savedValue = null;
  selectedOperation = null;
  shouldResetDisplay = true;
  updateDisplay();
}

function chooseOperation(operation) {
  if (selectedOperation && !shouldResetDisplay) {
    calculate();
  }

  savedValue = currentValue;
  selectedOperation = operation;
  shouldResetDisplay = true;
}

numberButtons.forEach((button) => {
  button.addEventListener("click", () => inputNumber(button.dataset.number));
});

operationButtons.forEach((button) => {
  button.addEventListener("click", () => chooseOperation(button.dataset.operation));
});

equalsButton.addEventListener("click", () => {
  if (selectedOperation) {
    calculate();
  }
});

clearButton.addEventListener("click", () => {
  currentValue = "0";
  savedValue = null;
  selectedOperation = null;
  shouldResetDisplay = false;
  updateDisplay();
});

deleteButton.addEventListener("click", () => {
  if (shouldResetDisplay) {
    return;
  }

  currentValue = currentValue.length > 1 ? currentValue.slice(0, -1) : "0";
  updateDisplay();
});

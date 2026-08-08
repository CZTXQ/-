const screen = document.querySelector("#screen");
const history = document.querySelector("#history");
const keys = document.querySelector(".keys");

let currentValue = "0";
let storedValue = null;
let pendingOperator = null;
let shouldResetScreen = false;
let displayHistory = "";

const operatorLabels = {
  "/": "÷",
  "*": "×",
  "-": "−",
  "+": "+",
};

function updateDisplay() {
  screen.value = currentValue;
  history.textContent = displayHistory;
}

function formatNumber(number) {
  if (!Number.isFinite(number)) {
    return "错误";
  }

  return Number.parseFloat(number.toFixed(10)).toString();
}

function appendNumber(number) {
  if (currentValue === "错误" || shouldResetScreen) {
    currentValue = number === "." ? "0." : number;
    shouldResetScreen = false;
    return;
  }

  if (number === "." && currentValue.includes(".")) {
    return;
  }

  currentValue = currentValue === "0" && number !== "." ? number : currentValue + number;
}

function calculate(first, operator, second) {
  const left = Number(first);
  const right = Number(second);

  switch (operator) {
    case "+":
      return formatNumber(left + right);
    case "-":
      return formatNumber(left - right);
    case "*":
      return formatNumber(left * right);
    case "/":
      return right === 0 ? "错误" : formatNumber(left / right);
    default:
      return second;
  }
}

function chooseOperator(operator) {
  if (pendingOperator !== null && !shouldResetScreen) {
    currentValue = calculate(storedValue, pendingOperator, currentValue);
  }

  storedValue = currentValue;
  pendingOperator = operator;
  displayHistory = `${storedValue} ${operatorLabels[pendingOperator]}`;
  shouldResetScreen = true;
}

function runEquals() {
  if (pendingOperator === null || storedValue === null) {
    return;
  }

  displayHistory = `${storedValue} ${operatorLabels[pendingOperator]} ${currentValue} =`;
  currentValue = calculate(storedValue, pendingOperator, currentValue);
  storedValue = null;
  pendingOperator = null;
  shouldResetScreen = true;
}

function clearCalculator() {
  currentValue = "0";
  storedValue = null;
  pendingOperator = null;
  shouldResetScreen = false;
  displayHistory = "";
}

function deleteLastDigit() {
  if (shouldResetScreen || currentValue === "错误") {
    currentValue = "0";
    shouldResetScreen = false;
    return;
  }

  currentValue = currentValue.length > 1 ? currentValue.slice(0, -1) : "0";
}

function applyPercent() {
  currentValue = formatNumber(Number(currentValue) / 100);
}

keys.addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (!button) {
    return;
  }

  if (button.dataset.number) {
    appendNumber(button.dataset.number);
  } else if (button.dataset.operator) {
    chooseOperator(button.dataset.operator);
  } else if (button.dataset.action === "equals") {
    runEquals();
  } else if (button.dataset.action === "clear") {
    clearCalculator();
  } else if (button.dataset.action === "delete") {
    deleteLastDigit();
  } else if (button.dataset.action === "percent") {
    applyPercent();
  }

  updateDisplay();
});

updateDisplay();

let number1 = "";
let number2 = "";
let operation = "";
let result = "";

function sum(num1, num2) {
  return num1 + num2;
}

function subtract(num1, num2) {
  return num1 - num2;
}

function multiply(num1, num2) {
  return num1 * num2;
}

function divide(num1, num2) {
  if (num2 === 0) return "Error";
  return num1 / num2;
}

const display = document.querySelector(".display");

function updateDisplay(value) {
  display.textContent = value || "0";
}

function operate(num1, num2, operation) {
  num1 = Number(num1);
  num2 = Number(num2);

  switch (operation) {
    case "+":
      result = sum(num1, num2);
      break;

    case "-":
      result = subtract(num1, num2);
      break;

    case "x":
      result = multiply(num1, num2);
      break;

    case "/":
      result = divide(num1, num2);
      break;

    default:
      return;
  }

  if (typeof result === "number") {
    result = Number(result.toFixed(10));
  }
  updateDisplay(result);

  number1 = result.toString();
  number2 = "";
  operation = "";
}

function handleKeyClick(key) {
  const keyValue = key.textContent;

  // CONTROLS
  if (key.classList.contains("control")) {
    switch (keyValue) {
      case "AC":
        number1 = "";
        number2 = "";
        operation = "";
        result = "";
        updateDisplay("0");
        break;

      case "=":
        if (number1 && operation && number2) {
          operate(number1, number2, operation);
        }
        break;
    }

    return;
  }

  // OPERATORS
  if (key.classList.contains("operator")) {
    if (!number1) return;

    if (number1 && operation && number2) {
      operate(number1, number2, operation);
    }

    operation = keyValue;
    return;
  }

  // DEL
  if (keyValue === "DEL") {
    if (!operation) {
      number1 = number1.slice(0, -1);
      updateDisplay(number1);
    } else {
      number2 = number2.slice(0, -1);
      updateDisplay(number2);
    }

    return;
  }

  // DECIMAL
  if (keyValue === ".") {
    if (!operation) {
      if (number1.includes(".")) return;

      number1 += ".";
      updateDisplay(number1);
    } else {
      if (number2.includes(".")) return;

      number2 += ".";
      updateDisplay(number2);
    }

    return;
  }

  // Numbers
  if (!operation) {
    number1 += keyValue;
    updateDisplay(number1);
  } else {
    number2 += keyValue;
    updateDisplay(number2);
  }
}

const general = document.querySelector(".general");

const createCalculatorKeys = () => {
  for (let i = 9; i >= 0; i--) {
    const key = document.createElement("button");
    key.classList = "key";
    key.textContent = i;
    general.appendChild(key);
  }

  const decimalKey = document.createElement("button");
  decimalKey.classList = "key";
  decimalKey.textContent = ".";
  general.appendChild(decimalKey);

  const deleteKey = document.createElement("button");
  deleteKey.classList = "key delete";
  deleteKey.textContent = "DEL";
  general.appendChild(deleteKey);
};

createCalculatorKeys();

const calculatorContainer = document.querySelector(".calculator-container");

calculatorContainer.addEventListener("click", (e) => {
  if (!e.target.classList.contains("key")) return;

  handleKeyClick(e.target);
});

let number1;
let number2;
let operation;
let result;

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
  return num1 / num2;
}

function operate(num1, num2, operation) {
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
      break;
  }
}

const keys = document.querySelector(".keys");
const createCalculatorKeys = () => {
  for (let i = 9; i >= 0; i--) {
    const key = document.createElement("button");
    key.classList = "key";
    key.textContent = i;
    keys.appendChild(key);
  }

  const decimalKey = document.createElement("button");
  decimalKey.classList = "key";
  decimalKey.textContent = ".";
  keys.appendChild(decimalKey);

  const deleteKey = document.createElement("button");
  deleteKey.classList = "key delete";
  deleteKey.textContent = "DEL";
  keys.appendChild(deleteKey);
};
createCalculatorKeys();

const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');
const clearButton = document.getElementById('clear');
const equalsButton = document.getElementById('equals');

let input = "";

// Add click listeners to number/operator buttons
buttons.forEach(button => {
  button.addEventListener('click', () => {
    input += button.getAttribute('data-value');
    display.value = input;
  });
});

// Clear button
clearButton.addEventListener('click', () => {
  input = "";
  display.value = "";
});

// Equals button
equalsButton.addEventListener('click', () => {
  try {
    // Evaluate safely
    if (input.trim() === "") {
      display.value = "";
      return;
    }
    let result = eval(input);
    if (!isFinite(result)) {
      throw new Error("Division by zero");
    }
    display.value = result;
    input = result.toString();
  } catch (error) {
    display.value = "Error";
    input = "";
  }
});

// Keyboard support
document.addEventListener('keydown', (e) => {
  if (e.key.match(/[0-9\+\-\*\/\.]/)) {
    input += e.key;
    display.value = input;
  } else if (e.key === "Enter") {
    e.preventDefault();
    equalsButton.click();
  } else if (e.key === "Backspace") {
    input = input.slice(0, -1);
    display.value = input;
  } else if (e.key.toLowerCase() === "c") {
    clearButton.click();
  }
});
const display = document.getElementById("display");
const result = document.getElementById("result");

function add(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
  result.textContent = "Your answer appears here";
}

function backspace() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    const expression = display.value;

    if (!/^[0-9+\-*/().\s]+$/.test(expression))
      throw new Error("Invalid input");

    const answer = Function(
      '"use strict"; return (' + expression + ')'
    )();

    if (!Number.isFinite(answer))
      throw new Error("Invalid calculation");

    result.textContent = "Answer: " + answer;
  } catch {
    result.textContent = "Please enter a valid calculation!";
  }
}

function explain() {
  calculate();

  if (result.textContent.startsWith("Answer:")) {
    result.textContent += " | Brain solved it successfully!";
  }
}

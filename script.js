const display = document.getElementById("display");
const keypad = document.querySelector(".keypad");

let expression = "";
const operators = ["+", "-", "*", "/", "%"];

function renderDisplay(text) {
  display.textContent = text || "0";
}

function evaluateExpression(expr) {
  // Parser matematika sederhana tanpa eval() agar lebih aman
  const tokens = expr.match(/(\d+(?:\.\d+)?|[+\-*/%])/g);
  if (!tokens || tokens.length === 0) return "";

  const values = [Number(tokens[0])];
  const ops = [];

  for (let i = 1; i < tokens.length; i += 2) {
    const op = tokens[i];
    const nextVal = Number(tokens[i + 1]);
    if (Number.isNaN(nextVal)) return "Error";

    if (op === "*" || op === "/" || op === "%") {
      const prevVal = values.pop();
      if ((op === "/" || op === "%") && nextVal === 0) return "Error";
      if (op === "*") values.push(prevVal * nextVal);
      if (op === "/") values.push(prevVal / nextVal);
      if (op === "%") values.push(prevVal % nextVal);
    } else {
      ops.push(op);
      values.push(nextVal);
    }
  }

  let result = values[0];
  for (let i = 0; i < ops.length; i++) {
    if (ops[i] === "+") result += values[i + 1];
    if (ops[i] === "-") result -= values[i + 1];
  }

  if (!Number.isFinite(result)) return "Error";
  return String(Number(result.toFixed(8)));
}

keypad.addEventListener("click", (event) => {
  const btn = event.target.closest("button");
  if (!btn) return;

  const action = btn.dataset.action;
  const value = btn.dataset.value;

  if (action === "clear") {
    expression = "";
    renderDisplay("0");
    return;
  }

  if (action === "delete") {
    expression = expression.slice(0, -1);
    renderDisplay(expression);
    return;
  }

  if (action === "equals") {
    if (!expression) return;
    const lastChar = expression.slice(-1);
    if (operators.includes(lastChar)) {
      expression = expression.slice(0, -1);
    }
    const result = evaluateExpression(expression);
    expression = result === "Error" ? "" : result;
    renderDisplay(result);
    return;
  }

  if (value) {
    const lastChar = expression.slice(-1);
    if (operators.includes(value) && (!expression || operators.includes(lastChar))) {
      return;
    }
    expression += value;
    renderDisplay(expression);
  }
});
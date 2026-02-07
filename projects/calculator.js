const num1El = document.getElementById("num1");
const num2El = document.getElementById("num2");
const outputEl = document.getElementById("calc-output");

document.getElementById("btn-add").addEventListener("click", () => runOp("plus"));
document.getElementById("btn-sub").addEventListener("click", () => runOp("minus"));
document.getElementById("btn-mul").addEventListener("click", () => runOp("times"));
document.getElementById("btn-div").addEventListener("click", () => runOp("divide"));
document.getElementById("btn-pow").addEventListener("click", () => runOp("power"));
document.getElementById("btn-clear").addEventListener("click", clearAll);

function readNumbers(){
  const a = Number(num1El.value);
  const b = Number(num2El.value);

  if (Number.isNaN(a) || Number.isNaN(b)){
    return { ok:false, a:0, b:0, msg:"Please enter valid numbers in both boxes." };
  }
  return { ok:true, a, b, msg:"" };
}

function showOutput(text, negative){
  outputEl.innerHTML = text;
  if (negative) outputEl.classList.add("negative");
  else outputEl.classList.remove("negative");
}

function runOp(op){
  const { ok, a, b, msg } = readNumbers();
  if (!ok){
    showOutput(msg, false);
    return;
  }

  let result;

  if (op === "plus") result = a + b;
  else if (op === "minus") result = a - b;
  else if (op === "times") result = a * b;
  else if (op === "divide"){
    if (b === 0){
      showOutput("Division by zero is not allowed.", false);
      return;
    }
    result = a / b;
  }
  else if (op === "power"){
    // REQUIRED: for-loop implementation (no Math.pow, no **)
    const exp = Math.trunc(b);

    if (exp < 0){
      showOutput("Use a non-negative integer exponent for **.", false);
      return;
    }

    result = 1;
    for (let i = 0; i < exp; i++){
      result = result * a;
    }
  }

  showOutput(`Result: ${result}`, result < 0);
}

function clearAll(){
  num1El.value = "";
  num2El.value = "";
  outputEl.innerHTML = "";
  outputEl.classList.remove("negative");
}

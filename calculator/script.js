const expressionEl = document.getElementById("expression");
const resultEl = document.getElementById("result");
const buttons = document.querySelectorAll(".btn");
let currentInput ="";
function updateDisplay(){
  // Screen-e * ar / er bodole × ar ÷ dekhanor jonno
  const formattedExpression = currentInput
  .replace(/\*/g, "x")
  .replace(/\//g, " ÷ ")
  .replace(/\+/g, " + ")
  .replace(/-/g, " - ");

  expressionEl.textContent = formattedExpression;
  if(!currentInput){
    resultEl.textContent = "0";
    return;
  }
  //is it valid then calculate
  try {
  const sanitized = currentInput.replace(/[+\-*/%.]+$/,"");
  if(sanitized){
    const evalResult = Function('"use strict";return('+ sanitized +")")();
    if ( Number.isFinite(evalResult)){
      // Decimal beshi boro hole round korbe
      resultEl.textContent = Number(evalResult.toFixed(8));
    }
  } 
}catch{
  // Incomplete typing-er somoy error ignore korbe
}}
function appendValue(val){
  const operators = ["+","-","*","/","%"];
  const lastChar = currentInput.slice(-1);
  if (currentInput === "" && ["+", "*", "/", "%"].includes(val)) return;
  if(operators.includes(lastChar) && operators.includes(val)){
    currentInput = currentInput.slice(0,-1)+val;
  }else{
    currentInput += val ;
  }
  updateDisplay();
}

function clearAll(){
  currentInput ="";
  expressionEl.textContent ="";
  resultEl.textContent = "0";
}

function deleteLast(){
  currentInput = currentInput.slice(0,-1);
  updateDisplay();
}

function calculateFinal(){
 try{
  const sanitized = currentInput.replace(/[+\-*/%.]+$/, "");
  if (!sanitized) return;

  const finalResult = Function('"use strict";return (' + sanitized + ")")();
  if (!Number.isFinite(finalResult)){
    resultEl.textContent = "Error";
    currentInput ="";
    return;
  }
  const rounded = String(Number(finalResult.toFixed(8)));
    expressionEl.textContent = "";
    resultEl.textContent = rounded;
    currentInput = rounded;
  }
  catch {
    resultEl.textContent = "Error";
    currentInput = "";
  }
 }
 buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const value = btn.getAttribute("data-value");
    const action = btn.getAttribute("data-action");

    if(value) appendValue(value);
    if(action === "clear") clearAll();
    if(action === "backspace") deleteLast();
    if(action === "calculate") calculateFinal();
  });
});
 
document.addEventListener("keydown", (e) => {
  const key = e.key;

  if((key >= "0" && key <= "9")|| key === "."){
    appendValue(key);
  } else if (["+", "-", "*", "/", "%"].includes(key)) {
    e.preventDefault();
    appendValue(key);
  } else if (key === "Enter" || key === "=") {
    e.preventDefault();
    calculateFinal();
  } else if (key === "Backspace") {
    deleteLast();
  } else if (key === "Escape" || key.toLowerCase() === "c") {
    clearAll();
  }
});
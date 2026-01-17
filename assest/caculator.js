//  let num1 = Number(prompt("Enter first number"));
//  let operator = prompt("Enter operator (+, -, *, /)");
//  let num2 = Number(prompt("Enter second number"));

//  let result;

//  if (operator === "+") {
//   result = num1 + num2;
// }
// else if (operator === "-") {
//   result = num1 - num2;
// }
//  else if (operator === "*") {
//   result = num1 * num2;
// }
// else if (operator === "/") {
//   result = num1 / num2;
// }
//  else {
//   alert("Invalid operator");
//  }

//  if (result !== undefined) {
//  alert("Result is: " + result);
//  }



let screen=document.getElementById("screen");

function press(val) {
  screen.value+=val

  
}
function calculate() {
  screen.value=eval(screen.value)

  
}

function clr() {
  screen.value ="";

  
}
function del() {
screen.value=screen.value.slice(0,-1);
  
}

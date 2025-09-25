var number1 = document.getElementById("num1");
var number2 = document.getElementById("num2");
var plusBtn = document.getElementById("plus");
var minBtn = document.getElementById("min");
var keerBtn = document.getElementById("keer");
var delenBtn = document.getElementById("delen");
var printResult = document.getElementById("result");
function AddNumbers() {
    var a = parseFloat(number1.value);
    var b = parseFloat(number2.value);
    var result = a + b;
    printResult.textContent = result.toString();
}
plusBtn.addEventListener("click", AddNumbers);
function SubtractNumbers() {
    var a = parseFloat(number1.value);
    var b = parseFloat(number2.value);
    var result = a - b;
    printResult.textContent = result.toString();
}
minBtn.addEventListener("click", SubtractNumbers);
function MultiplyNumbers() {
    var a = parseFloat(number1.value);
    var b = parseFloat(number2.value);
    var result = a * b;
    printResult.textContent = result.toString();
}
keerBtn.addEventListener("click", MultiplyNumbers);
function DivideNumbers() {
    var a = parseFloat(number1.value);
    var b = parseFloat(number2.value);
    var result = a / b;
    printResult.textContent = result.toString();
}
delenBtn.addEventListener("click", DivideNumbers);

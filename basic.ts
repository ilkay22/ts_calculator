const number1 = document.getElementById("num1") as HTMLInputElement
const number2 = document.getElementById("num2") as HTMLInputElement

const plusBtn = document.getElementById("plus") as HTMLButtonElement
const minBtn = document.getElementById("min") as HTMLButtonElement
const keerBtn = document.getElementById("keer") as HTMLButtonElement
const delenBtn = document.getElementById("delen") as HTMLButtonElement

const printResult = document.getElementById("result") as HTMLDivElement

function AddNumbers(){
    let a = parseFloat(number1.value);
    let b = parseFloat(number2.value);
    let result = a+b;
    printResult.textContent = result.toString();
}
plusBtn.addEventListener("click", AddNumbers)

function SubtractNumbers(){
    let a = parseFloat(number1.value);
    let b = parseFloat(number2.value);
    let result = a-b;
    printResult.textContent = result.toString();
}
minBtn.addEventListener("click", SubtractNumbers)

function MultiplyNumbers(){
    let a = parseFloat(number1.value)
    let b = parseFloat(number2.value)
    let result = a*b
    printResult.textContent = result.toString()
}
keerBtn.addEventListener("click", MultiplyNumbers)

function DivideNumbers(){
    let a = parseFloat(number1.value);
    let b = parseFloat(number2.value)
    let result = a/b;
    printResult.textContent = result.toString()
}
delenBtn.addEventListener("click", DivideNumbers)

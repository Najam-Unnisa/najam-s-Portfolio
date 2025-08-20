
const display = document.querySelector('#display');

let currentInput = '';
let operator = '';
let previousInput = '';
let result = '';

function appendNumber(number) {
 
        currentInput += number;
        display.value = `${previousInput} ${operator} ${currentInput}`; // Update display with current input and operator
    
}

function appendOperation(operation) {

if(currentInput === '') return;

    if (previousInput !== '') { 
        calculate();
    }
    operator = operation;
    previousInput = currentInput;
    currentInput = '';
    display.value = `${previousInput} ${operator}`;
    
}

function calculate() {
    if (previousInput === '' || currentInput === '') return;

    const prev = parseFloat(previousInput);
    const curr = parseFloat(currentInput);

    switch (operator) {
        case '+':
            result = prev + curr;
            break;
        case '-':
            result = prev - curr;
            break;
            case '*':
                result = prev * curr;
                break;
                case '/':
                    if(curr===0){
                        alert("cannaot divide by zero");
                        return;   
                    }
                    result = prev / curr;
                    break;
        default:
            return;
   }
   currentInput = result.toString();
    previousInput = '';
    operator = '';
    display.value = currentInput;
}

   function clearOperator() {

    currentInput = '';
    operator = '';
    previousInput = '';
    result = '';
    display.value = '0';
    
   }
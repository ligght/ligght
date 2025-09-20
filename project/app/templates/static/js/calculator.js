// Calculator functionality
let calculatorDisplay = '0';
let previousValue = '';
let operation = '';
let waitingForNewValue = false;

document.addEventListener('DOMContentLoaded', function() {
    updateCalculatorDisplay();
    updateLoanCalculation();
});

function updateCalculatorDisplay() {
    document.getElementById('calculator-display').textContent = calculatorDisplay;
}

function appendToCalculator(value) {
    if (['+', '-', '*', '/'].includes(value)) {
        if (previousValue && operation && !waitingForNewValue) {
            calculateResult();
        }
        previousValue = calculatorDisplay;
        operation = value;
        waitingForNewValue = true;
        return;
    }

    if (waitingForNewValue) {
        calculatorDisplay = value;
        waitingForNewValue = false;
    } else {
        calculatorDisplay = calculatorDisplay === '0' ? value : calculatorDisplay + value;
    }
    
    updateCalculatorDisplay();
}

function calculateResult() {
    if (!previousValue || !operation) return;
    
    const prev = parseFloat(previousValue);
    const current = parseFloat(calculatorDisplay);
    let result = 0;

    switch (operation) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            result = current !== 0 ? prev / current : 0;
            break;
    }

    calculatorDisplay = result.toString();
    previousValue = '';
    operation = '';
    waitingForNewValue = true;
    updateCalculatorDisplay();
}

function clearCalculator() {
    calculatorDisplay = '0';
    previousValue = '';
    operation = '';
    waitingForNewValue = false;
    updateCalculatorDisplay();
}

// Loan Calculator
function updateLoanCalculation() {
    const loanAmount = parseInt(document.getElementById('loan-amount').value);
    const loanDuration = parseInt(document.getElementById('loan-duration').value);
    const interestRate = 12; // Fixed 12% annual rate
    
    // Update display values
    document.getElementById('loan-amount-display').textContent = formatPrice(loanAmount);
    document.getElementById('loan-duration-display').textContent = loanDuration + ' years';
    
    // Calculate loan payment
    const principal = loanAmount;
    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = loanDuration * 12;
    
    const monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / 
                          (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    
    const totalPayment = monthlyPayment * numberOfPayments;
    const totalInterest = totalPayment - principal;
    
    // Update results
    document.getElementById('monthly-payment').textContent = formatPrice(monthlyPayment);
    document.getElementById('total-payment').textContent = formatPrice(totalPayment);
    document.getElementById('total-interest').textContent = formatPrice(totalInterest);
}
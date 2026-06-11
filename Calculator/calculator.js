"use strict";
const state = {
    display: '0',
    previousValue: null,
    operator: null,
    waitingForOperand: false,
    expression: '',
};
function updateDisplay() {
    const displayEl = document.getElementById('display');
    const exprEl = document.getElementById('expression');
    displayEl.textContent = state.display;
    exprEl.textContent = state.expression;
}
function clearAll() {
    state.display = '0';
    state.previousValue = null;
    state.operator = null;
    state.waitingForOperand = false;
    state.expression = '';
    updateDisplay();
}
function inputDigit(digit) {
    if (state.waitingForOperand) {
        state.display = digit;
        state.waitingForOperand = false;
    }
    else {
        state.display =
            state.display === '0' ? digit : state.display + digit;
    }
    updateDisplay();
}
function inputDecimal() {
    if (state.waitingForOperand) {
        state.display = '0.';
        state.waitingForOperand = false;
        updateDisplay();
        return;
    }
    if (!state.display.includes('.')) {
        state.display += '.';
    }
    updateDisplay();
}
function toggleSign() {
    const value = parseFloat(state.display);
    state.display = String(-value);
    updateDisplay();
}
function performOperation(nextOperator) {
    var _a;
    const inputValue = parseFloat(state.display);
    if (state.operator && !state.waitingForOperand) {
        const result = calculate(state.previousValue, state.operator, inputValue);
        state.display = formatResult(result);
        state.previousValue = result;
    }
    else {
        state.previousValue = inputValue;
    }
    state.waitingForOperand = true;
    state.operator = nextOperator;
    const opSymbols = {
        '+': '+', '-': '−', '*': '×', '/': '÷',
        '\\': '\\', '^': '^', '%': '%',
    };
    state.expression = `${state.previousValue} ${(_a = opSymbols[nextOperator]) !== null && _a !== void 0 ? _a : nextOperator}`;
    updateDisplay();
}
function calculate(a, op, b) {
    switch (op) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/':
            if (b === 0)
                throw new Error('Division by zero');
            return a / b;
        case '\\':
            if (b === 0)
                throw new Error('Division by zero');
            return Math.trunc(a / b);
        case '^': return Math.pow(a, b);
        case '%': return a % b;
        default: return b;
    }
}
function formatResult(value) {
    if (!isFinite(value))
        return 'Error';
    const str = value.toPrecision(12);
    return String(parseFloat(str));
}
function equals() {
    var _a;
    if (state.operator === null || state.waitingForOperand)
        return;
    const inputValue = parseFloat(state.display);
    try {
        const result = calculate(state.previousValue, state.operator, inputValue);
        const opSymbols = {
            '+': '+', '-': '−', '*': '×', '/': '÷',
            '\\': '\\', '^': '^', '%': '%',
        };
        state.expression = `${state.previousValue} ${(_a = opSymbols[state.operator]) !== null && _a !== void 0 ? _a : state.operator} ${inputValue} =`;
        state.display = formatResult(result);
        state.previousValue = null;
        state.operator = null;
        state.waitingForOperand = true;
    }
    catch (_b) {
        state.display = 'Error';
        state.expression = '';
        state.previousValue = null;
        state.operator = null;
        state.waitingForOperand = true;
    }
    updateDisplay();
}
function backspace() {
    if (state.waitingForOperand)
        return;
    if (state.display.length > 1) {
        state.display = state.display.slice(0, -1);
    }
    else {
        state.display = '0';
    }
    updateDisplay();
}
// Keyboard support
document.addEventListener('keydown', (e) => {
    const key = e.key;
    if (key >= '0' && key <= '9')
        inputDigit(key);
    else if (key === '.')
        inputDecimal();
    else if (key === '+')
        performOperation('+');
    else if (key === '-')
        performOperation('-');
    else if (key === '*')
        performOperation('*');
    else if (key === '/') {
        e.preventDefault();
        performOperation('/');
    }
    else if (key === '^')
        performOperation('^');
    else if (key === '%')
        performOperation('%');
    else if (key === 'Enter' || key === '=')
        equals();
    else if (key === 'Backspace')
        backspace();
    else if (key === 'Escape')
        clearAll();
});
// Expose to HTML
window.inputDigit = inputDigit;
window.inputDecimal = inputDecimal;
window.clearAll = clearAll;
window.toggleSign = toggleSign;
window.performOperation = performOperation;
window.equals = equals;
window.backspace = backspace;
updateDisplay();

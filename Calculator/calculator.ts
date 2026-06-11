type Operator = '+' | '-' | '*' | '/' | '\\' | '^' | '%' | null;

interface CalcState {
  display: string;
  previousValue: number | null;
  operator: Operator;
  waitingForOperand: boolean;
  expression: string;
}

const state: CalcState = {
  display: '0',
  previousValue: null,
  operator: null,
  waitingForOperand: false,
  expression: '',
};

function updateDisplay(): void {
  const displayEl = document.getElementById('display') as HTMLElement;
  const exprEl = document.getElementById('expression') as HTMLElement;
  displayEl.textContent = state.display;
  exprEl.textContent = state.expression;
}

function clearAll(): void {
  state.display = '0';
  state.previousValue = null;
  state.operator = null;
  state.waitingForOperand = false;
  state.expression = '';
  updateDisplay();
}

function inputDigit(digit: string): void {
  if (state.waitingForOperand) {
    state.display = digit;
    state.waitingForOperand = false;
  } else {
    state.display =
      state.display === '0' ? digit : state.display + digit;
  }
  updateDisplay();
}

function inputDecimal(): void {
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

function toggleSign(): void {
  const value = parseFloat(state.display);
  state.display = String(-value);
  updateDisplay();
}

function performOperation(nextOperator: Operator): void {
  const inputValue = parseFloat(state.display);

  if (state.operator && !state.waitingForOperand) {
    const result = calculate(state.previousValue!, state.operator, inputValue);
    state.display = formatResult(result);
    state.previousValue = result;
  } else {
    state.previousValue = inputValue;
  }

  state.waitingForOperand = true;
  state.operator = nextOperator;

  const opSymbols: Record<string, string> = {
    '+': '+', '-': '−', '*': '×', '/': '÷',
    '\\': '\\', '^': '^', '%': '%',
  };

  state.expression = `${state.previousValue} ${opSymbols[nextOperator!] ?? nextOperator}`;
  updateDisplay();
}

function calculate(a: number, op: Operator, b: number): number {
  switch (op) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/':
      if (b === 0) throw new Error('Division by zero');
      return a / b;
    case '\\':
      if (b === 0) throw new Error('Division by zero');
      return Math.trunc(a / b);
    case '^': return Math.pow(a, b);
    case '%': return a % b;
    default: return b;
  }
}

function formatResult(value: number): string {
  if (!isFinite(value)) return 'Error';
  const str = value.toPrecision(12);
  return String(parseFloat(str));
}

function equals(): void {
  if (state.operator === null || state.waitingForOperand) return;

  const inputValue = parseFloat(state.display);
  try {
    const result = calculate(state.previousValue!, state.operator, inputValue);
    const opSymbols: Record<string, string> = {
      '+': '+', '-': '−', '*': '×', '/': '÷',
      '\\': '\\', '^': '^', '%': '%',
    };
    state.expression = `${state.previousValue} ${opSymbols[state.operator] ?? state.operator} ${inputValue} =`;
    state.display = formatResult(result);
    state.previousValue = null;
    state.operator = null;
    state.waitingForOperand = true;
  } catch {
    state.display = 'Error';
    state.expression = '';
    state.previousValue = null;
    state.operator = null;
    state.waitingForOperand = true;
  }
  updateDisplay();
}

function backspace(): void {
  if (state.waitingForOperand) return;
  if (state.display.length > 1) {
    state.display = state.display.slice(0, -1);
  } else {
    state.display = '0';
  }
  updateDisplay();
}

// Keyboard support
document.addEventListener('keydown', (e: KeyboardEvent) => {
  const key = e.key;
  if (key >= '0' && key <= '9') inputDigit(key);
  else if (key === '.') inputDecimal();
  else if (key === '+') performOperation('+');
  else if (key === '-') performOperation('-');
  else if (key === '*') performOperation('*');
  else if (key === '/') { e.preventDefault(); performOperation('/'); }
  else if (key === '^') performOperation('^');
  else if (key === '%') performOperation('%');
  else if (key === 'Enter' || key === '=') equals();
  else if (key === 'Backspace') backspace();
  else if (key === 'Escape') clearAll();
});

// Expose to HTML
(window as any).inputDigit = inputDigit;
(window as any).inputDecimal = inputDecimal;
(window as any).clearAll = clearAll;
(window as any).toggleSign = toggleSign;
(window as any).performOperation = performOperation;
(window as any).equals = equals;
(window as any).backspace = backspace;

updateDisplay();

# CSC426 — GUI Calculator

A user-friendly, web-based GUI calculator built with **TypeScript**, HTML5, and CSS3.

## Features

| Button | Function |
|--------|----------|
| `+` | Addition |
| `−` | Subtraction |
| `×` | Multiplication |
| `÷` | Division |
| `INT÷` (`\`) | Integer (floor) division |
| `^` | Exponentiation (power) |
| `%` | Modulo (remainder) |
| `C` | Clear all |
| `⌫` | Backspace |
| `+/−` | Toggle sign |
| `.` | Decimal point |
| `=` | Evaluate |

## Keyboard Support

| Key | Action |
|-----|--------|
| `0–9` | Digit input |
| `+ - * /` | Operators |
| `^` | Power |
| `%` | Modulo |
| `Enter` or `=` | Evaluate |
| `Backspace` | Delete last digit |
| `Escape` | Clear all |

## Project Structure

```
calculator/
├── src/
│   └── calculator.ts      # TypeScript source logic
├── dist/
│   └── calculator.js      # Compiled JavaScript (auto-generated)
├── index.html             # Main UI
├── tsconfig.json          # TypeScript config
├── package.json
└── README.md
```

## Setup & Running

### Prerequisites
- [Node.js](https://nodejs.org/) (v14+)

### Install & Build

```bash
# Install dependencies
npm install

# Compile TypeScript
npx tsc

# Open in browser
open index.html
```

Or just open `index.html` directly in any modern browser (make sure `dist/calculator.js` is compiled first).

## Screenshots

> *(Add screenshots of your running calculator here)*

## Author

**CSC426** — Practical Assignment  
Department of Computer Science

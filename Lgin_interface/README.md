# CSC426 — Login Authentication App

A responsive web-based login authentication app built with HTML, CSS, and JavaScript.

## Features

- Username & password input fields
- Real-time input validation with inline error messages
- Show/hide password toggle
- Submit / Login button with loading state
- Reset / Cancel button that clears the form
- Success screen on correct credentials
- Error toast notification on wrong credentials
- Keyboard support (Enter to submit)
- Fully responsive — works on mobile and desktop

## Validation Rules

| Field | Rules |
|-------|-------|
| Username | Required · min 3 characters · no spaces |
| Password | Required · min 6 characters |

## Demo Credentials

```
Username: admin
Password: Password1!
```

## Project Structure

```
login-app/
├── index.html    ← Complete app (single file)
└── README.md
```

## Deploy to Netlify

### Option A — Drag & Drop (Fastest)
1. Go to [netlify.com](https://netlify.com) and sign in
2. From your dashboard click **"Add new site" → "Deploy manually"**
3. Drag the `login-app/` folder into the upload area
4. Netlify gives you a live URL instantly ✅

### Option B — Via GitHub (Recommended)
1. Push this folder to your `CSC426` GitHub repo
2. Go to [netlify.com](https://netlify.com) → **"Add new site" → "Import from Git"**
3. Connect your GitHub account and select the `CSC426` repo
4. Set **Publish directory** to `login-app`
5. Click **Deploy site** ✅

## Author

**CSC426** — Practical Assignment  
Department of Computer Science

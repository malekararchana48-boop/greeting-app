# Greeting App

A modern greeting web application with a centered UI and three random background animations (confetti, party popper, glowing burst).

## Requirements

- Node.js 18+ and npm

## Setup

```bash
cd "c:\Users\malek\OneDrive\Desktop\Greeting app"
npm install
```

## Commands

**Development server (live reload):**
```bash
npm run dev
```
Then open http://localhost:5173 in your browser.

**Build for production:**
```bash
npm run build
```

**Preview production build:**
```bash
npm run preview
```
Then open the URL shown (e.g. http://localhost:4173).

**Run tests:**
```bash
npm run test
```

**Run tests in watch mode:**
```bash
npm run test:watch
```

## Features

- Label: "Enter Your Name"
- Text input with placeholder: "Type your name here"
- "Greet" button
- On click: displays "Hello, &lt;name&gt;" below the button (or "Hello, Guest!" if empty)
- Three animations chosen at random per click: confetti, party popper, glowing burst
- Animations do not overlap; the previous one is cleared before the next runs

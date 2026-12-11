# Loan EMI Calculator — Frontend

A React, Vite, and Tailwind CSS frontend that collects loan details and displays calculation results returned by the Express backend.

## Features

- Live EMI, total interest, and total repayment estimates calculated by the backend
- Input validation and a principal-versus-interest chart
- Responsive layout
- No calculation history or database persistence

## Installation and development

```powershell
npm install
npm run dev
```

Start the backend in a separate terminal with `cd backend; npm install; npm run dev`. The frontend sends validated loan details to `POST http://localhost:5000/api/calculate`.

Open the URL printed by Vite (by default, `http://localhost:5173`).

## Production build

```powershell
npm run build
```

The generated site is written to `dist/`.

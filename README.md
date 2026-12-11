# Loan EMI Calculator

A React and Vite frontend with an Express backend. The frontend collects loan details and displays the result; all EMI calculations and authoritative input validation run in the backend.

## Features

- Live EMI, total interest, and total repayment estimates from the backend
- Reducing-balance calculation, including zero-interest loans
- Input validation and responsive loan breakdown chart
- No calculation history or database persistence

## Calculation API

The frontend sends loan inputs to `POST /api/calculate`. The backend validates the values and returns the EMI, total interest, total repayment, and principal/interest percentages. The frontend displays those results; it does not calculate EMI.

Example request:

```json
{
  "amount": 1000000,
  "annualRate": 9,
  "tenureMonths": 120
}
```

The backend accepts loan amounts from `1000` to `1000000000`, annual rates from `0` to `100`, and whole-month tenures from `1` to `600`.

`GET /api/health` checks that the backend is running.

## Run the applications

Run these commands from the project root. Start the backend in one terminal:

```powershell
cd backend
npm install
npm run dev
```

Start the frontend in a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open the URL printed by Vite (by default, `http://localhost:5173`). The backend runs on port `5000` by default and does not require MongoDB. Run only one backend instance on that port at a time.

To create a production build:

```powershell
cd frontend
npm run build
```

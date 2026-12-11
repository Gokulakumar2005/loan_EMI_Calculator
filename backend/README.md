# Loan EMI Calculator Backend

The Express API validates loan details and calculates EMI, total interest, total repayment, and principal/interest percentages. It does not persist calculations and does not require MongoDB.

## Run

```powershell
npm install
npm run dev
```

The API listens on port `5000` by default.

## Endpoints

- `GET /api/health` checks that the backend is running.
- `POST /api/calculate` accepts `amount`, `annualRate`, and `tenureMonths` and returns the calculation.

Loan amount must be between `1000` and `1000000000`, annual rate between `0` and `100`, and tenure between `1` and `600` whole months.

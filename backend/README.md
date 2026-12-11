# Loan EMI Calculator — Backend API

An independent Node.js, Express.js, and MongoDB (Mongoose) REST API implementing strict **MVC (Model-View-Controller)** architecture for calculating and persisting loan EMI records.

## Technology Stack

- **Runtime:** Node.js (ES Modules)
- **Framework:** Express.js
- **Database:** MongoDB (Local or MongoDB Atlas)
- **ODM:** Mongoose
- **Middleware / Utilities:** `dotenv`, `cors`

## Folder Structure

```text
backend/
├── config/
│   └── database.js              # MongoDB connection setup
├── controllers/
│   └── calculationController.js # Request handlers for calculation CRUD
├── middleware/
│   ├── errorHandler.js          # Centralized Express error handling
│   ├── validateCalculation.js   # Request body validation
│   └── validateObjectId.js      # MongoDB ObjectId parameter validation
├── models/
│   └── Calculation.js           # Mongoose schema and model (calculations collection)
├── routes/
│   └── calculationRoutes.js     # REST route definitions
├── utils/
│   └── calculateEmi.js          # Independent reducing-balance & 0% EMI calculator
├── .env.example
├── .gitignore
├── package.json
├── server.js                    # Express application bootstrap
└── README.md
```

## Installation & Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables by copying `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   Update `MONGODB_URI` in `.env` for your local MongoDB instance or MongoDB Atlas cluster:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/loan_emi_calculator
   NODE_ENV=development
   FRONTEND_URL=http://localhost:5173
   ```

## Running the Server

- **Development mode (auto-reload with nodemon):**
  ```bash
  npm run dev
  ```

- **Production mode:**
  ```bash
  npm start
  ```

The server listens on `http://localhost:5000` by default.

## REST API Endpoints

| Method | Endpoint | Description | Status Codes |
|---|---|---|---|
| `GET` | `/api/health` | Check API health status | `200` |
| `POST` | `/api/calculations` | Validate inputs, calculate EMI on server, save to MongoDB | `201`, `400`, `500` |
| `GET` | `/api/calculations` | Retrieve the latest 10 calculations (newest first) | `200`, `500` |
| `GET` | `/api/calculations/:id` | Retrieve a single calculation by MongoDB ObjectId | `200`, `400`, `404`, `500` |
| `DELETE` | `/api/calculations/:id` | Delete a saved calculation by MongoDB ObjectId | `200`, `400`, `404`, `500` |

### Sample Request (`POST /api/calculations`)

```json
{
  "amount": 1000000,
  "annualRate": 9,
  "tenureMonths": 120
}
```

### Sample Success Response (`201 Created`)

```json
{
  "success": true,
  "message": "Calculation saved successfully",
  "data": {
    "_id": "65f1a2b3c4d5e6f7a8b9c0d1",
    "amount": 1000000,
    "annualRate": 9,
    "tenureMonths": 120,
    "emi": 12667.58,
    "totalInterest": 520109.6,
    "totalPayment": 1520109.6,
    "createdAt": "2026-12-11T14:30:00.000Z",
    "updatedAt": "2026-12-11T14:30:00.000Z"
  }
}
```

## Validation Rules

- **`amount`**: Required finite number between `1,000` and `1,000,000,000` (`₹1,00,00,00,000`).
- **`annualRate`**: Required finite number between `0` and `100` (decimals allowed).
- **`tenureMonths`**: Required whole integer between `1` and `600` months.

All financial figures (`emi`, `totalInterest`, `totalPayment`) are independently computed on the backend regardless of client-side previews.

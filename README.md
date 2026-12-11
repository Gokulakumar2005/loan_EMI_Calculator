<<<<<<< HEAD
# Full-Stack Loan EMI Calculator

A full-stack Loan EMI Calculator built as **two completely independent applications** — a React.js + Tailwind CSS frontend and a Node.js + Express.js + MongoDB (Mongoose) MVC backend — communicating strictly over REST APIs.

## Project Separation

- `frontend/` — Standalone Vite + React.js + JSX + Tailwind CSS client with its own `package.json`, dependencies, and `.env` configuration. Never connects directly to MongoDB.
- `backend/` — Standalone Node.js + Express.js (ES Modules) + Mongoose REST API using MVC architecture with its own `package.json`, dependencies, and `.env` configuration. Independently validates inputs and recalculates EMI before persisting to MongoDB.

## Technology Stack

### Frontend
- React.js (Functional Components & Hooks)
- JavaScript (ES6+) & JSX
- Tailwind CSS
- Vite
- Fetch API

### Backend
- Node.js & Express.js (ES Modules)
- MongoDB & Mongoose
- `dotenv` & `cors`
- MVC Architecture (`models`, `controllers`, `routes`, `middleware`, `utils`, `config`)

## Architecture & API Communication

```text
[ React Frontend (:5173) ]  --- HTTP / JSON (REST API) --->  [ Express Backend (:5000) ]  --->  [ MongoDB ]
```

| Action | HTTP Request | Backend Handling |
|---|---|---|
| Health Check | `GET /api/health` | Returns API readiness JSON |
| Save Calculation | `POST /api/calculations` | Validates inputs, recalculates EMI on server, saves to `calculations` collection |
| Fetch History | `GET /api/calculations` | Returns latest 10 records sorted newest first |
| Fetch One Record | `GET /api/calculations/:id` | Validates ObjectId and returns matching calculation |
| Delete Record | `DELETE /api/calculations/:id` | Validates ObjectId and deletes record |

## Folder Structure

```text
loan-emi-calculator/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── README.md
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── server.js
│   └── README.md
└── README.md
```

## Environment Setup

### 1. Backend Environment (`backend/.env`)

```bash
cd backend
cp .env.example .env
```

`backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/loan_emi_calculator
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

### 2. Frontend Environment (`frontend/.env`)

```bash
cd frontend
cp .env.example .env
```

`frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

## Installation & Running Both Projects

Open two separate terminal windows.

### Terminal 1: Start Backend

```bash
cd backend
npm install
npm run dev
```

For production:
```bash
npm start
```

### Terminal 2: Start Frontend

```bash
cd frontend
npm install
npm run dev
```

For production build:
```bash
npm run build
```

Then open `http://localhost:5173` in your browser.

## Testing Instructions

### Backend API Testing (Postman / curl)

1. **Health Check:** `GET http://localhost:5000/api/health`
2. **Create Calculation (Standard):**
   `POST http://localhost:5000/api/calculations`
   ```json
   { "amount": 1000000, "annualRate": 9, "tenureMonths": 120 }
   ```
   Expected EMI: `12667.58`, Total Payment: `1520109.6`, Total Interest: `520109.6`.
3. **Create Calculation (Zero Interest):**
   `POST http://localhost:5000/api/calculations`
   ```json
   { "amount": 120000, "annualRate": 0, "tenureMonths": 12 }
   ```
   Expected EMI: `10000`, Total Payment: `120000`, Total Interest: `0`.
4. **Validation Rejection:** Send negative amount, rate `> 100`, or decimal tenure (`12.5`) -> `400 Bad Request`.
5. **ObjectId Validation:** `GET http://localhost:5000/api/calculations/invalid-id` -> `400 Bad Request`.
6. **History & Delete:** `GET /api/calculations`, `GET /api/calculations/:id`, and `DELETE /api/calculations/:id`.

### Frontend Testing

1. Verify live EMI updates when modifying Loan Amount, Interest Rate, and Tenure.
2. Test validation errors for amounts `< 1000`, negative values, rates `> 100`, and decimal tenures.
3. Click **Save Calculation** and verify loading feedback, success banner, and immediate history refresh.
4. Click **Load** on a saved record and **Delete** with inline confirmation.
5. Check responsive desktop two-column and mobile vertical layouts.
=======
# loan_EMI_Calculator
>>>>>>> 5769698d175e7f69fae0c2797311cabd01bf21f6

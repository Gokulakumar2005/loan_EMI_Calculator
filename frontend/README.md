# Loan EMI Calculator — Frontend

An independent React.js, JavaScript (JSX), Vite, and Tailwind CSS financial dashboard that calculates real-time EMI previews and communicates with the backend REST API to save, view, and delete loan calculation records.

## Technology Stack

- **Framework:** React.js (Functional Components & Hooks)
- **Language:** JavaScript (ES6+ / JSX)
- **Styling:** Tailwind CSS
- **Build Tool:** Vite
- **HTTP Client:** Fetch API (`src/services/calculationService.js`)

## Folder Structure

```text
frontend/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── CalculationHistory.jsx
│   │   ├── EmiResult.jsx
│   │   ├── ErrorMessage.jsx
│   │   ├── Header.jsx
│   │   ├── Loading.jsx
│   │   ├── LoanChart.jsx
│   │   └── LoanForm.jsx
│   ├── services/
│   │   └── calculationService.js
│   ├── utils/
│   │   ├── currencyFormatter.js
│   │   └── emiCalculator.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## Installation

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Environment Configuration

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Contents of `.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

> **Note:** Never store database credentials in the frontend. All persistence is handled via the backend REST API.

## Development Startup

Start the Vite development server:

```bash
npm run dev
```

The frontend runs on `http://localhost:5173` by default.

## Production Build

Create an optimized production bundle in `dist/`:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Backend API Dependency

The frontend relies on the independent backend REST API running at `VITE_API_URL` (`http://localhost:5000/api`) for:

- `POST /calculations` — Saving validated loan parameters (server recalculates EMI before persisting)
- `GET /calculations` — Fetching the latest 10 saved calculations
- `GET /calculations/:id` — Loading a specific saved calculation
- `DELETE /calculations/:id` — Deleting a saved calculation

## Screenshots

- **Desktop Dashboard:** Two-column layout featuring the validated loan input form on the left, dark navy EMI summary and principal-vs-interest breakdown chart on the right, and a 10-record history table below.
- **Mobile Layout:** Single-column vertical stack with full-width controls and a horizontally scrollable history table.

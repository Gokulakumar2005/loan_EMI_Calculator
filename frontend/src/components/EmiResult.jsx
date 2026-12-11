import { formatINR } from '../utils/currencyFormatter.js';

const EmiResult = ({ calculation, error, isCalculating, isValid }) => {
  return (
    <section className="rounded-2xl bg-slate-900 p-6 text-white shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Estimated Monthly EMI
          </p>
          <p className="mt-1.5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {calculation ? formatINR(calculation.emi) : '—'}
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-400 ring-1 ring-inset ring-emerald-400/25">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          {calculation ? `${calculation.annualRate}% p.a.` : 'EMI'}
        </span>
      </div>

      {!isValid ? (
        <div className="mt-5 rounded-xl border border-slate-800 bg-slate-800/50 px-4 py-5 text-sm text-slate-300">
          Enter valid loan amount, interest rate, and tenure values to view your
          EMI breakdown.
        </div>
      ) : error ? (
        <div
          className="mt-5 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-5 text-sm text-red-200"
          role="alert"
        >
          {error}
        </div>
      ) : !calculation || isCalculating ? (
        <div
          className="mt-5 rounded-xl border border-slate-800 bg-slate-800/50 px-4 py-5 text-sm text-slate-300"
          role="status"
          aria-live="polite"
        >
          Calculating EMI on the backend...
        </div>
      ) : (
        <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-slate-800/70 p-4">
            <dt className="text-xs font-medium text-slate-400">
              Principal Amount
            </dt>
            <dd className="mt-1 text-lg font-semibold text-white">
              {formatINR(calculation.amount)}
            </dd>
          </div>

          <div className="rounded-xl bg-slate-800/70 p-4">
            <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Total Interest
            </dt>
            <dd className="mt-1 text-lg font-semibold text-emerald-400">
              {formatINR(calculation.totalInterest)}
            </dd>
          </div>

          <div className="rounded-xl bg-slate-800/70 p-4">
            <dt className="text-xs font-medium text-slate-400">
              Total Repayment
            </dt>
            <dd className="mt-1 text-lg font-semibold text-white">
              {formatINR(calculation.totalPayment)}
            </dd>
          </div>

          <div className="rounded-xl bg-slate-800/70 p-4">
            <dt className="text-xs font-medium text-slate-400">Loan Tenure</dt>
            <dd className="mt-1 text-base font-semibold text-slate-100">
              {calculation.tenureMonths} months
            </dd>
          </div>
        </dl>
      )}
    </section>
  );
};

export default EmiResult;

import { LOAN_LIMITS } from '../utils/emiCalculator.js';
import { formatINR } from '../utils/currencyFormatter.js';
import Loading from './Loading.jsx';
import ErrorMessage from './ErrorMessage.jsx';

/**
 * Controlled loan input form with field-level validation and save action.
 */
const LoanForm = ({
  values,
  errors,
  isValid,
  onChange,
  onSave,
  onReset,
  isSaving,
  saveStatus,
  onClearStatus,
}) => {
  const handleFieldChange = (field) => (event) => {
    const rawValue = event.target.value;
    // Block leading negative sign entry in controlled inputs
    if (rawValue.startsWith('-')) {
      return;
    }
    onChange(field, rawValue);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!isValid || isSaving) return;
    onSave();
  };

  const numericAmount = Number(values.amount);
  const showFormattedPreview =
    values.amount !== '' && Number.isFinite(numericAmount) && numericAmount > 0;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Loan Parameters
          </h2>
          <p className="mt-0.5 text-sm text-slate-500">
            Adjust amount, interest rate, and tenure to preview EMI.
          </p>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
        >
          Reset
        </button>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Loan Amount */}
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label
              htmlFor="loan-amount"
              className="block text-sm font-medium text-slate-700"
            >
              Loan Amount (₹)
            </label>
            {showFormattedPreview && (
              <span className="text-xs font-medium text-blue-700">
                {formatINR(numericAmount, false)}
              </span>
            )}
          </div>
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-sm font-semibold text-slate-400">
              ₹
            </span>
            <input
              id="loan-amount"
              name="amount"
              type="number"
              min={LOAN_LIMITS.MIN_AMOUNT}
              max={LOAN_LIMITS.MAX_AMOUNT}
              step="1000"
              value={values.amount}
              onChange={handleFieldChange('amount')}
              placeholder="e.g. 1000000"
              aria-invalid={Boolean(errors.amount)}
              aria-describedby={errors.amount ? 'amount-error' : 'amount-hint'}
              className={`w-full rounded-xl border bg-slate-50 py-2.5 pl-8 pr-4 text-sm font-medium text-slate-900 outline-none transition focus:bg-white focus:ring-2 ${
                errors.amount
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                  : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
              }`}
            />
          </div>
          {errors.amount ? (
            <p id="amount-error" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.amount}
            </p>
          ) : (
            <p id="amount-hint" className="mt-1.5 text-xs text-slate-400">
              Range: ₹1,000 to ₹1,00,00,00,000
            </p>
          )}
        </div>

        {/* Annual Interest Rate */}
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label
              htmlFor="annual-rate"
              className="block text-sm font-medium text-slate-700"
            >
              Annual Interest Rate (%)
            </label>
            <span className="text-xs text-slate-400">0% – 100% p.a.</span>
          </div>
          <div className="relative">
            <input
              id="annual-rate"
              name="annualRate"
              type="number"
              min={LOAN_LIMITS.MIN_RATE}
              max={LOAN_LIMITS.MAX_RATE}
              step="0.1"
              value={values.annualRate}
              onChange={handleFieldChange('annualRate')}
              placeholder="e.g. 9.0"
              aria-invalid={Boolean(errors.annualRate)}
              aria-describedby={errors.annualRate ? 'rate-error' : 'rate-hint'}
              className={`w-full rounded-xl border bg-slate-50 py-2.5 pl-3.5 pr-10 text-sm font-medium text-slate-900 outline-none transition focus:bg-white focus:ring-2 ${
                errors.annualRate
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                  : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
              }`}
            />
            <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5 text-sm font-semibold text-slate-400">
              %
            </span>
          </div>
          {errors.annualRate ? (
            <p id="rate-error" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.annualRate}
            </p>
          ) : (
            <p id="rate-hint" className="mt-1.5 text-xs text-slate-400">
              Decimal values allowed (e.g. 8.75). Use 0 for interest-free loans.
            </p>
          )}
        </div>

        {/* Loan Tenure */}
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label
              htmlFor="loan-tenure"
              className="block text-sm font-medium text-slate-700"
            >
              Loan Tenure (Months)
            </label>
            {!errors.tenureMonths && Number(values.tenureMonths) >= 12 && (
              <span className="text-xs font-medium text-slate-500">
                {(Number(values.tenureMonths) / 12).toFixed(1).replace(/\.0$/, '')}{' '}
                yrs
              </span>
            )}
          </div>
          <div className="relative">
            <input
              id="loan-tenure"
              name="tenureMonths"
              type="number"
              min={LOAN_LIMITS.MIN_TENURE}
              max={LOAN_LIMITS.MAX_TENURE}
              step="1"
              value={values.tenureMonths}
              onChange={handleFieldChange('tenureMonths')}
              placeholder="e.g. 120"
              aria-invalid={Boolean(errors.tenureMonths)}
              aria-describedby={errors.tenureMonths ? 'tenure-error' : 'tenure-hint'}
              className={`w-full rounded-xl border bg-slate-50 py-2.5 pl-3.5 pr-16 text-sm font-medium text-slate-900 outline-none transition focus:bg-white focus:ring-2 ${
                errors.tenureMonths
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                  : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
              }`}
            />
            <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
              Months
            </span>
          </div>
          {errors.tenureMonths ? (
            <p id="tenure-error" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.tenureMonths}
            </p>
          ) : (
            <p id="tenure-hint" className="mt-1.5 text-xs text-slate-400">
              Whole months only, between 1 and 600 (up to 50 years).
            </p>
          )}
        </div>

        {/* Save Status Feedback */}
        {saveStatus?.type === 'error' && (
          <ErrorMessage
            message={saveStatus.message}
            onDismiss={onClearStatus}
          />
        )}

        {saveStatus?.type === 'success' && (
          <div
            role="status"
            className="flex items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800"
          >
            <span>{saveStatus.message}</span>
            <button
              type="button"
              onClick={onClearStatus}
              className="rounded px-2 py-0.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
            >
              Close
            </button>
          </div>
        )}

        <button
          type="submit"
          disabled={!isValid || isSaving}
          className="flex w-full items-center justify-center rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500"
        >
          {isSaving ? (
            <Loading inline size="sm" message="Saving calculation..." />
          ) : (
            'Save Calculation'
          )}
        </button>
      </form>
    </section>
  );
};

export default LoanForm;

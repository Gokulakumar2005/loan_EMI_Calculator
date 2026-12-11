import { formatINR } from '../utils/currencyFormatter.js';

const LoanChart = ({ calculation, error, isCalculating, isValid }) => {
  const principalPercent = calculation?.principalPercent ?? 0;
  const interestPercent = calculation?.interestPercent ?? 0;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-base font-semibold text-slate-900">
          Repayment Breakdown
        </h3>
        {calculation && (
          <span className="text-xs font-medium text-slate-500">
            Principal vs. Interest
          </span>
        )}
      </div>

      {!isValid ? (
        <p className="mt-4 text-sm text-slate-400">
          Provide valid loan inputs to visualize the principal and interest share.
        </p>
      ) : error ? (
        <p className="mt-4 text-sm text-red-600" role="status">
          The repayment breakdown is unavailable until the backend calculation succeeds.
        </p>
      ) : isCalculating || !calculation ? (
        <p className="mt-4 text-sm text-slate-400" role="status">
          Waiting for the backend calculation...
        </p>
      ) : (
        <div className="mt-4 space-y-4">
          <div
            className="flex h-4 w-full overflow-hidden rounded-full bg-slate-100"
            role="img"
            aria-label={`Principal ${principalPercent}% and Interest ${interestPercent}%`}
          >
            <div
              className="bg-blue-600 transition-all duration-300"
              style={{ width: `${principalPercent}%` }}
            />
            <div
              className="bg-emerald-500 transition-all duration-300"
              style={{ width: `${interestPercent}%` }}
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="h-3 w-3 rounded-full bg-blue-600" />
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Principal ({principalPercent.toFixed(1)}%)
                  </p>
                  <p className="text-sm font-semibold text-slate-900">
                    {formatINR(calculation.amount)}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="h-3 w-3 rounded-full bg-emerald-500" />
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Total Interest ({interestPercent.toFixed(1)}%)
                  </p>
                  <p className="text-sm font-semibold text-emerald-700">
                    {formatINR(calculation.totalInterest)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default LoanChart;

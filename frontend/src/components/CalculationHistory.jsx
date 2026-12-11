import { useState } from 'react';
import { formatDateTime, formatINR } from '../utils/currencyFormatter.js';
import Loading from './Loading.jsx';
import ErrorMessage from './ErrorMessage.jsx';

/**
 * Displays the latest 10 saved calculations fetched from the backend API,
 * supporting refresh, single-record inspection, and confirmed deletion.
 */
const CalculationHistory = ({
  calculations,
  isLoading,
  error,
  onRefresh,
  onDelete,
  onSelectCalculation,
  deletingId,
  loadingRecordId,
}) => {
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const handleConfirmDelete = async (id) => {
    await onDelete(id);
    setConfirmDeleteId(null);
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Saved Calculation History
          </h2>
          <p className="mt-0.5 text-sm text-slate-500">
            Showing the latest {calculations.length} saved{' '}
            {calculations.length === 1 ? 'record' : 'records'} (newest first, max 10).
          </p>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          disabled={isLoading}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <svg
            className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
          Refresh
        </button>
      </div>

      {error && (
        <div className="mb-4">
          <ErrorMessage message={error} onRetry={onRefresh} />
        </div>
      )}

      {isLoading ? (
        <Loading message="Fetching saved calculations..." />
      ) : calculations.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-6 py-10 text-center">
          <p className="text-sm font-semibold text-slate-700">
            No saved calculations yet
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Configure your loan parameters above and click &ldquo;Save Calculation&rdquo; to
            store a record.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th scope="col" className="whitespace-nowrap px-4 py-3.5">
                  Loan Amount
                </th>
                <th scope="col" className="whitespace-nowrap px-4 py-3.5">
                  Interest Rate
                </th>
                <th scope="col" className="whitespace-nowrap px-4 py-3.5">
                  Tenure
                </th>
                <th scope="col" className="whitespace-nowrap px-4 py-3.5">
                  Monthly EMI
                </th>
                <th scope="col" className="whitespace-nowrap px-4 py-3.5">
                  Total Interest
                </th>
                <th scope="col" className="whitespace-nowrap px-4 py-3.5">
                  Total Repayment
                </th>
                <th scope="col" className="whitespace-nowrap px-4 py-3.5">
                  Created Date
                </th>
                <th
                  scope="col"
                  className="whitespace-nowrap px-4 py-3.5 text-right"
                >
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {calculations.map((item) => {
                const isConfirming = confirmDeleteId === item._id;
                const isDeleting = deletingId === item._id;
                const isFetchingSingle = loadingRecordId === item._id;

                return (
                  <tr
                    key={item._id}
                    className="transition hover:bg-slate-50/80"
                  >
                    <td className="whitespace-nowrap px-4 py-3.5 font-medium text-slate-900">
                      {formatINR(item.amount)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-slate-700">
                      {item.annualRate}%
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-slate-700">
                      {item.tenureMonths} mo
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 font-semibold text-blue-700">
                      {formatINR(item.emi)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 font-medium text-emerald-700">
                      {formatINR(item.totalInterest)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 font-medium text-slate-900">
                      {formatINR(item.totalPayment)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-xs text-slate-500">
                      {formatDateTime(item.createdAt)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-right">
                      {isConfirming ? (
                        <div className="inline-flex items-center gap-1.5">
                          <span className="text-xs font-medium text-slate-600">
                            Delete?
                          </span>
                          <button
                            type="button"
                            onClick={() => handleConfirmDelete(item._id)}
                            disabled={isDeleting}
                            className="rounded-lg bg-red-600 px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-red-700 disabled:opacity-60"
                          >
                            {isDeleting ? 'Deleting...' : 'Confirm'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            disabled={isDeleting}
                            className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 transition hover:bg-slate-100"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onSelectCalculation(item._id)}
                            disabled={isFetchingSingle}
                            className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-60"
                          >
                            {isFetchingSingle ? 'Loading...' : 'Load'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(item._id)}
                            disabled={isDeleting}
                            className="rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700 transition hover:bg-red-100 disabled:opacity-60"
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default CalculationHistory;

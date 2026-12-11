const inrFormatterWithDecimals = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const inrFormatterWhole = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

/**
 * Formats a numeric value in Indian Rupee (INR) notation.
 *
 * @param {number} value
 * @param {boolean} [showDecimals=true]
 * @returns {string}
 */
export const formatINR = (value, showDecimals = true) => {
  const numericValue = Number(value);
  if (!Number.isFinite(numericValue)) {
    return '₹0.00';
  }

  return showDecimals
    ? inrFormatterWithDecimals.format(numericValue)
    : inrFormatterWhole.format(numericValue);
};

/**
 * Formats an ISO timestamp into a readable local date/time string.
 *
 * @param {string} isoDate
 * @returns {string}
 */
export const formatDateTime = (isoDate) => {
  if (!isoDate) return '—';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '—';

  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};

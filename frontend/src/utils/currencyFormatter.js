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

export const formatINR = (value, showDecimals = true) => {
  const numericValue = Number(value);
  if (!Number.isFinite(numericValue)) {
    return '₹0.00';
  }

  return showDecimals
    ? inrFormatterWithDecimals.format(numericValue)
    : inrFormatterWhole.format(numericValue);
};

const limits = {
  amount: { min: 1000, max: 1000000000 },
  annualRate: { min: 0, max: 100 },
  tenureMonths: { min: 1, max: 600 },
};

const validateCalculation = (req, res, next) => {
  const body =
    req.body && typeof req.body === 'object' && !Array.isArray(req.body)
      ? req.body
      : {};
  const { amount, annualRate, tenureMonths } = body;
  const errors = {};

  if (typeof amount !== 'number' || !Number.isFinite(amount)) {
    errors.amount = 'Enter a valid numeric loan amount.';
  } else if (amount < limits.amount.min) {
    errors.amount = `Minimum loan amount is ₹${limits.amount.min.toLocaleString('en-IN')}.`;
  } else if (amount > limits.amount.max) {
    errors.amount = `Maximum loan amount is ₹${limits.amount.max.toLocaleString('en-IN')}.`;
  }

  if (typeof annualRate !== 'number' || !Number.isFinite(annualRate)) {
    errors.annualRate = 'Enter a valid interest rate.';
  } else if (annualRate < limits.annualRate.min) {
    errors.annualRate = 'Interest rate cannot be negative.';
  } else if (annualRate > limits.annualRate.max) {
    errors.annualRate = `Maximum interest rate is ${limits.annualRate.max}%.`;
  }

  if (
    typeof tenureMonths !== 'number' ||
    !Number.isFinite(tenureMonths) ||
    !Number.isInteger(tenureMonths)
  ) {
    errors.tenureMonths = 'Loan tenure must be a whole number of months.';
  } else if (
    tenureMonths < limits.tenureMonths.min ||
    tenureMonths > limits.tenureMonths.max
  ) {
    errors.tenureMonths = `Loan tenure must be between ${limits.tenureMonths.min} and ${limits.tenureMonths.max} months.`;
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Please correct the invalid loan details.',
      errors,
    });
  }

  req.calculationInput = { amount, annualRate, tenureMonths };
  return next();
};

export default validateCalculation;

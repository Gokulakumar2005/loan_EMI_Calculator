import { LOAN_LIMITS } from '../utils/calculateEmi.js';

/**
 * Parses a raw request field into a finite number, rejecting booleans,
 * empty/whitespace strings, objects, arrays, NaN, and Infinity.
 *
 * @param {unknown} value
 * @returns {number | null}
 */
const parseFiniteNumber = (value) => {
  if (value === undefined || value === null || typeof value === 'boolean') {
    return null;
  }

  if (typeof value === 'object') {
    return null;
  }

  if (typeof value === 'string' && value.trim() === '') {
    return null;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};

/**
 * Validates incoming calculation payload (amount, annualRate, tenureMonths).
 * Rejects missing or invalid values with a 400 Bad Request response.
 */
const validateCalculation = (req, res, next) => {
  const { amount, annualRate, tenureMonths } = req.body || {};
  const errors = {};

  const parsedAmount = parseFiniteNumber(amount);
  if (amount === undefined || amount === null || amount === '') {
    errors.amount = 'Loan amount is required';
  } else if (parsedAmount === null) {
    errors.amount = 'Loan amount must be a valid finite number';
  } else if (parsedAmount < LOAN_LIMITS.MIN_AMOUNT) {
    errors.amount = `Loan amount must be at least ₹${LOAN_LIMITS.MIN_AMOUNT.toLocaleString('en-IN')}`;
  } else if (parsedAmount > LOAN_LIMITS.MAX_AMOUNT) {
    errors.amount = `Loan amount cannot exceed ₹${LOAN_LIMITS.MAX_AMOUNT.toLocaleString('en-IN')}`;
  }

  const parsedRate = parseFiniteNumber(annualRate);
  if (annualRate === undefined || annualRate === null || annualRate === '') {
    errors.annualRate = 'Annual interest rate is required';
  } else if (parsedRate === null) {
    errors.annualRate = 'Annual interest rate must be a valid finite number';
  } else if (parsedRate < LOAN_LIMITS.MIN_RATE || parsedRate > LOAN_LIMITS.MAX_RATE) {
    errors.annualRate = `Annual interest rate must be between ${LOAN_LIMITS.MIN_RATE}% and ${LOAN_LIMITS.MAX_RATE}%`;
  }

  const parsedTenure = parseFiniteNumber(tenureMonths);
  if (tenureMonths === undefined || tenureMonths === null || tenureMonths === '') {
    errors.tenureMonths = 'Loan tenure is required';
  } else if (parsedTenure === null) {
    errors.tenureMonths = 'Loan tenure must be a valid whole number';
  } else if (!Number.isInteger(parsedTenure)) {
    errors.tenureMonths = 'Loan tenure must be a whole number (decimals are not allowed)';
  } else if (
    parsedTenure < LOAN_LIMITS.MIN_TENURE ||
    parsedTenure > LOAN_LIMITS.MAX_TENURE
  ) {
    errors.tenureMonths = `Loan tenure must be between ${LOAN_LIMITS.MIN_TENURE} and ${LOAN_LIMITS.MAX_TENURE} months`;
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Invalid input data',
      errors,
    });
  }

  req.validatedCalculation = {
    amount: parsedAmount,
    annualRate: parsedRate,
    tenureMonths: parsedTenure,
  };

  return next();
};

export default validateCalculation;

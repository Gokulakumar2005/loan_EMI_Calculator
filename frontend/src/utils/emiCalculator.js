export const LOAN_LIMITS = {
  MIN_AMOUNT: 1000,
  MAX_AMOUNT: 1000000000, // ₹1,00,00,00,000
  MIN_RATE: 0,
  MAX_RATE: 100,
  MIN_TENURE: 1,
  MAX_TENURE: 600,
};

const roundToTwo = (value) => Math.round((value + Number.EPSILON) * 100) / 100;

/**
 * Validates controlled loan form input values.
 *
 * @param {{ amount: string|number, annualRate: string|number, tenureMonths: string|number }} values
 * @returns {{ isValid: boolean, errors: { amount?: string, annualRate?: string, tenureMonths?: string } }}
 */
export const validateLoanInputs = ({ amount, annualRate, tenureMonths }) => {
  const errors = {};

  const rawAmount = String(amount ?? '').trim();
  const parsedAmount = Number(rawAmount);
  if (rawAmount === '') {
    errors.amount = 'Loan amount is required.';
  } else if (!Number.isFinite(parsedAmount)) {
    errors.amount = 'Enter a valid numeric loan amount.';
  } else if (parsedAmount <= 0) {
    errors.amount = 'Loan amount must be a positive value.';
  } else if (parsedAmount < LOAN_LIMITS.MIN_AMOUNT) {
    errors.amount = `Minimum loan amount is ₹${LOAN_LIMITS.MIN_AMOUNT.toLocaleString('en-IN')}.`;
  } else if (parsedAmount > LOAN_LIMITS.MAX_AMOUNT) {
    errors.amount = `Maximum loan amount is ₹${LOAN_LIMITS.MAX_AMOUNT.toLocaleString('en-IN')}.`;
  }

  const rawRate = String(annualRate ?? '').trim();
  const parsedRate = Number(rawRate);
  if (rawRate === '') {
    errors.annualRate = 'Annual interest rate is required.';
  } else if (!Number.isFinite(parsedRate)) {
    errors.annualRate = 'Enter a valid interest rate.';
  } else if (parsedRate < LOAN_LIMITS.MIN_RATE) {
    errors.annualRate = 'Interest rate cannot be negative.';
  } else if (parsedRate > LOAN_LIMITS.MAX_RATE) {
    errors.annualRate = `Maximum interest rate is ${LOAN_LIMITS.MAX_RATE}%.`;
  }

  const rawTenure = String(tenureMonths ?? '').trim();
  const parsedTenure = Number(rawTenure);
  if (rawTenure === '') {
    errors.tenureMonths = 'Loan tenure is required.';
  } else if (!Number.isFinite(parsedTenure)) {
    errors.tenureMonths = 'Enter a valid tenure in months.';
  } else if (parsedTenure < 0) {
    errors.tenureMonths = 'Loan tenure cannot be negative.';
  } else if (!Number.isInteger(parsedTenure) || rawTenure.includes('.')) {
    errors.tenureMonths = 'Loan tenure must be a whole number (no decimals).';
  } else if (
    parsedTenure < LOAN_LIMITS.MIN_TENURE ||
    parsedTenure > LOAN_LIMITS.MAX_TENURE
  ) {
    errors.tenureMonths = `Loan tenure must be between ${LOAN_LIMITS.MIN_TENURE} and ${LOAN_LIMITS.MAX_TENURE} months.`;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Calculates live frontend EMI preview using the reducing-balance formula.
 * Handles 0% interest loans without division by zero.
 *
 * @param {number} amount
 * @param {number} annualRate
 * @param {number} tenureMonths
 * @returns {{
 *   emi: number,
 *   totalInterest: number,
 *   totalPayment: number,
 *   principalPercent: number,
 *   interestPercent: number
 * } | null}
 */
export const calculateEmi = (amount, annualRate, tenureMonths) => {
  const { isValid } = validateLoanInputs({ amount, annualRate, tenureMonths });
  if (!isValid) {
    return null;
  }

  const principal = Number(amount);
  const rate = Number(annualRate);
  const tenure = Number(tenureMonths);

  let emi;
  let totalPayment;
  let totalInterest;

  if (rate === 0) {
    emi = roundToTwo(principal / tenure);
    totalPayment = roundToTwo(principal);
    totalInterest = 0;
  } else {
    const monthlyRate = rate / 12 / 100;
    const compoundFactor = Math.pow(1 + monthlyRate, tenure);
    const denominator = compoundFactor - 1;

    if (denominator === 0) {
      emi = roundToTwo(principal / tenure);
      totalPayment = roundToTwo(principal);
      totalInterest = 0;
    } else {
      const rawEmi = (principal * monthlyRate * compoundFactor) / denominator;
      emi = roundToTwo(rawEmi);
      totalPayment = roundToTwo(emi * tenure);
      totalInterest = roundToTwo(Math.max(0, totalPayment - principal));
    }
  }

  const principalPercent =
    totalPayment > 0 ? roundToTwo((principal / totalPayment) * 100) : 100;
  const interestPercent =
    totalPayment > 0 ? roundToTwo(Math.max(0, 100 - principalPercent)) : 0;

  return {
    emi,
    totalInterest,
    totalPayment,
    principalPercent,
    interestPercent,
  };
};

export default calculateEmi;

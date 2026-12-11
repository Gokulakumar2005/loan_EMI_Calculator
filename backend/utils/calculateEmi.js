export const LOAN_LIMITS = {
  MIN_AMOUNT: 1000,
  MAX_AMOUNT: 1000000000, // ₹1,00,00,00,000
  MIN_RATE: 0,
  MAX_RATE: 100,
  MIN_TENURE: 1,
  MAX_TENURE: 600,
};

/**
 * Rounds a numeric value to two decimal places using standard half-up precision.
 * @param {number} value
 * @returns {number}
 */
const roundToTwo = (value) => Math.round((value + Number.EPSILON) * 100) / 100;

/**
 * Calculates reducing-balance EMI, total interest, and total repayment.
 * Independently validates inputs and handles zero-interest loans cleanly.
 *
 * @param {number} amount - Principal loan amount
 * @param {number} annualRate - Annual interest rate in percentage (0 to 100)
 * @param {number} tenureMonths - Tenure in whole months (1 to 600)
 * @returns {{ emi: number, totalInterest: number, totalPayment: number }}
 */
export const calculateEmi = (amount, annualRate, tenureMonths) => {
  const principal = Number(amount);
  const rate = Number(annualRate);
  const tenure = Number(tenureMonths);

  if (
    !Number.isFinite(principal) ||
    principal < LOAN_LIMITS.MIN_AMOUNT ||
    principal > LOAN_LIMITS.MAX_AMOUNT
  ) {
    throw new Error(
      `Loan amount must be between ${LOAN_LIMITS.MIN_AMOUNT} and ${LOAN_LIMITS.MAX_AMOUNT}`
    );
  }

  if (
    !Number.isFinite(rate) ||
    rate < LOAN_LIMITS.MIN_RATE ||
    rate > LOAN_LIMITS.MAX_RATE
  ) {
    throw new Error(
      `Annual interest rate must be between ${LOAN_LIMITS.MIN_RATE} and ${LOAN_LIMITS.MAX_RATE}`
    );
  }

  if (
    !Number.isInteger(tenure) ||
    tenure < LOAN_LIMITS.MIN_TENURE ||
    tenure > LOAN_LIMITS.MAX_TENURE
  ) {
    throw new Error(
      `Loan tenure must be a whole number between ${LOAN_LIMITS.MIN_TENURE} and ${LOAN_LIMITS.MAX_TENURE} months`
    );
  }

  // Handle 0% interest rate without division by zero
  if (rate === 0) {
    const emi = roundToTwo(principal / tenure);
    const totalPayment = roundToTwo(principal);
    const totalInterest = 0;

    return { emi, totalInterest, totalPayment };
  }

  const monthlyRate = rate / 12 / 100;
  const compoundFactor = Math.pow(1 + monthlyRate, tenure);
  const denominator = compoundFactor - 1;

  if (denominator === 0) {
    // Fallback for extremely small positive rates where floating point underflows
    const emi = roundToTwo(principal / tenure);
    const totalPayment = roundToTwo(principal);
    const totalInterest = 0;

    return { emi, totalInterest, totalPayment };
  }

  const rawEmi = (principal * monthlyRate * compoundFactor) / denominator;
  const emi = roundToTwo(rawEmi);
  const totalPayment = roundToTwo(emi * tenure);
  const totalInterest = roundToTwo(Math.max(0, totalPayment - principal));

  return { emi, totalInterest, totalPayment };
};

export default calculateEmi;

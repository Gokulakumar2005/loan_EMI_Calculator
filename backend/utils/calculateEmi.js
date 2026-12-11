const roundToTwo = (value) => Math.round((value + Number.EPSILON) * 100) / 100;

const calculateEmi = ({ amount, annualRate, tenureMonths }) => {
  const monthlyRate = annualRate / 12 / 100;
  let emi;

  if (monthlyRate === 0) {
    emi = roundToTwo(amount / tenureMonths);
  } else {
    const compoundFactor = Math.pow(1 + monthlyRate, tenureMonths);
    const denominator = compoundFactor - 1;
    emi =
      denominator === 0
        ? roundToTwo(amount / tenureMonths)
        : roundToTwo(
            (amount * monthlyRate * compoundFactor) / denominator
          );
  }

  const totalPayment = roundToTwo(emi * tenureMonths);
  const totalInterest = roundToTwo(Math.max(0, totalPayment - amount));
  const principalPercent =
    totalPayment > 0 ? roundToTwo((amount / totalPayment) * 100) : 100;
  const interestPercent =
    totalPayment > 0 ? roundToTwo(Math.max(0, 100 - principalPercent)) : 0;

  return {
    amount,
    annualRate,
    tenureMonths,
    emi,
    totalInterest,
    totalPayment,
    principalPercent,
    interestPercent,
  };
};

export default calculateEmi;

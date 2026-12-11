import mongoose from 'mongoose';
import { LOAN_LIMITS } from '../utils/calculateEmi.js';

const calculationSchema = new mongoose.Schema(
  {
    amount: {
      type: Number,
      required: [true, 'Loan amount is required'],
      min: [
        LOAN_LIMITS.MIN_AMOUNT,
        `Loan amount must be at least ${LOAN_LIMITS.MIN_AMOUNT}`,
      ],
      max: [
        LOAN_LIMITS.MAX_AMOUNT,
        `Loan amount cannot exceed ${LOAN_LIMITS.MAX_AMOUNT}`,
      ],
    },
    annualRate: {
      type: Number,
      required: [true, 'Annual interest rate is required'],
      min: [
        LOAN_LIMITS.MIN_RATE,
        `Annual interest rate cannot be less than ${LOAN_LIMITS.MIN_RATE}%`,
      ],
      max: [
        LOAN_LIMITS.MAX_RATE,
        `Annual interest rate cannot exceed ${LOAN_LIMITS.MAX_RATE}%`,
      ],
    },
    tenureMonths: {
      type: Number,
      required: [true, 'Loan tenure is required'],
      min: [
        LOAN_LIMITS.MIN_TENURE,
        `Loan tenure must be at least ${LOAN_LIMITS.MIN_TENURE} month`,
      ],
      max: [
        LOAN_LIMITS.MAX_TENURE,
        `Loan tenure cannot exceed ${LOAN_LIMITS.MAX_TENURE} months`,
      ],
      validate: {
        validator: Number.isInteger,
        message: 'Loan tenure must be a whole number of months',
      },
    },
    emi: {
      type: Number,
      required: [true, 'Calculated EMI is required'],
      min: [0, 'EMI cannot be negative'],
    },
    totalInterest: {
      type: Number,
      required: [true, 'Calculated total interest is required'],
      min: [0, 'Total interest cannot be negative'],
    },
    totalPayment: {
      type: Number,
      required: [true, 'Calculated total repayment is required'],
      min: [0, 'Total repayment cannot be negative'],
    },
  },
  {
    timestamps: true,
    collection: 'calculations',
  }
);

const Calculation = mongoose.model('Calculation', calculationSchema);

export default Calculation;

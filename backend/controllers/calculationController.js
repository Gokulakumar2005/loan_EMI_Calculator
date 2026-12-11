import Calculation from '../models/Calculation.js';
import calculateEmi from '../utils/calculateEmi.js';

/**
 * POST /api/calculations
 * Independently recalculates EMI, total interest, and total repayment on the server,
 * persists the record to MongoDB, and returns the saved document.
 */
export const createCalculation = async (req, res, next) => {
  try {
    const { amount, annualRate, tenureMonths } =
      req.validatedCalculation || req.body;

    const { emi, totalInterest, totalPayment } = calculateEmi(
      amount,
      annualRate,
      tenureMonths
    );

    const savedCalculation = await Calculation.create({
      amount,
      annualRate,
      tenureMonths,
      emi,
      totalInterest,
      totalPayment,
    });

    return res.status(201).json({
      success: true,
      message: 'Calculation saved successfully',
      data: savedCalculation,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * GET /api/calculations
 * Retrieves the latest 10 saved calculations sorted newest first.
 */
export const getCalculations = async (req, res, next) => {
  try {
    const calculations = await Calculation.find()
      .sort({ createdAt: -1 })
      .limit(10);

    return res.status(200).json({
      success: true,
      message: 'Calculations retrieved successfully',
      data: calculations,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * GET /api/calculations/:id
 * Retrieves a single saved calculation by its MongoDB ObjectId.
 */
export const getCalculationById = async (req, res, next) => {
  try {
    const calculation = await Calculation.findById(req.params.id);

    if (!calculation) {
      return res.status(404).json({
        success: false,
        message: 'Calculation not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Calculation retrieved successfully',
      data: calculation,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * DELETE /api/calculations/:id
 * Deletes a saved calculation by its MongoDB ObjectId.
 */
export const deleteCalculation = async (req, res, next) => {
  try {
    const deletedCalculation = await Calculation.findByIdAndDelete(
      req.params.id
    );

    if (!deletedCalculation) {
      return res.status(404).json({
        success: false,
        message: 'Calculation not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Calculation deleted successfully',
      data: deletedCalculation,
    });
  } catch (error) {
    return next(error);
  }
};

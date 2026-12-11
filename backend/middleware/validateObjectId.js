import mongoose from 'mongoose';

/**
 * Validates that the `:id` route parameter is a valid 24-character MongoDB ObjectId.
 */
const validateObjectId = (req, res, next) => {
  const { id } = req.params;
  const isHex24 = typeof id === 'string' && /^[0-9a-fA-F]{24}$/.test(id);

  if (!isHex24 || !mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid calculation ID format',
    });
  }

  return next();
};

export default validateObjectId;

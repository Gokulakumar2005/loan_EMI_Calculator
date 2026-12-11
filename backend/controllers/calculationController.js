import calculateEmi from '../utils/calculateEmi.js';

const calculate = (req, res) => {
  const result = calculateEmi(req.calculationInput);

  return res.status(200).json({
    success: true,
    message: 'Calculation completed successfully.',
    data: result,
  });
};

export default calculate;

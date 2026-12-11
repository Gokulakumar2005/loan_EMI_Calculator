import { Router } from 'express';
import {
  createCalculation,
  getCalculations,
  getCalculationById,
  deleteCalculation,
} from '../controllers/calculationController.js';
import validateCalculation from '../middleware/validateCalculation.js';
import validateObjectId from '../middleware/validateObjectId.js';

const router = Router();

router.post('/', validateCalculation, createCalculation);
router.get('/', getCalculations);
router.get('/:id', validateObjectId, getCalculationById);
router.delete('/:id', validateObjectId, deleteCalculation);

export default router;

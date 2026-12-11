import { Router } from 'express';
import calculate from '../controllers/calculationController.js';
import validateCalculation from '../middleware/validateCalculation.js';

const router = Router();

router.post('/', validateCalculation, calculate);

export default router;

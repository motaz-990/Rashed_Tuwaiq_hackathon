import { Router } from 'express';
import {
  getCitizenDashboard,
  getTransactions,
  getMonthlyPoints,
  getVATCashback,
} from '../controllers/citizenController';
import { authenticate, authorize } from '../middleware/auth';
import { UserRole } from '../models/User';

const router = Router();

// All routes require authentication and citizen role
router.use(authenticate);
router.use(authorize(UserRole.CITIZEN));

// Citizen dashboard
router.get('/dashboard', getCitizenDashboard);

// Transaction history
router.get('/transactions', getTransactions);

// Monthly points
router.get('/points', getMonthlyPoints);

// VAT cashback information
router.get('/cashback', getVATCashback);

export default router;
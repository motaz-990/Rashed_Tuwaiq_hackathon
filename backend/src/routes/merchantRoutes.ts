import { Router } from 'express';
import {
  getMerchantDashboard,
  getMarketInsights,
  getPurchasingTrends,
  getSalesAnalytics,
} from '../controllers/merchantController';
import { authenticate, authorize } from '../middleware/auth';
import { UserRole } from '../models/User';

const router = Router();

// All routes require authentication and merchant role
router.use(authenticate);
router.use(authorize(UserRole.MERCHANT));

// Merchant dashboard
router.get('/dashboard', getMerchantDashboard);

// Market insights
router.get('/insights', getMarketInsights);

// Purchasing trends
router.get('/trends', getPurchasingTrends);

// Sales analytics
router.get('/analytics', getSalesAnalytics);

export default router;
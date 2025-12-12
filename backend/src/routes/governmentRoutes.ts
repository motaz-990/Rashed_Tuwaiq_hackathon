import { Router } from 'express';
import {
  getGovernmentDashboard,
  getAggregatedReports,
  getEconomicIndicators,
  getLocalizationOpportunities,
  exportReport,
} from '../controllers/governmentController';
import { authenticate, authorize } from '../middleware/auth';
import { UserRole } from '../models/User';

const router = Router();

// All routes require authentication and government role
router.use(authenticate);
router.use(authorize(UserRole.GOVERNMENT));

// Government dashboard
router.get('/dashboard', getGovernmentDashboard);

// Aggregated reports
router.get('/reports', getAggregatedReports);

// Economic indicators
router.get('/indicators', getEconomicIndicators);

// Industrial localization opportunities
router.get('/localization', getLocalizationOpportunities);

// Export report
router.get('/export', exportReport);

export default router;
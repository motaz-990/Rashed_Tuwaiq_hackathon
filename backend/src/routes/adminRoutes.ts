import { Router } from 'express';
import {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  getSystemStats,
  updateCitizenDataController,
  getAllTransactions,
  createTransaction,
  removeTransaction,
  getSectorData,
  updateSectorData,
  addSectorData,
  deleteSectorData,
  getExpenditureData,
  updateExpenditureData,
  addExpenditureData,
  deleteExpenditureData,
} from '../controllers/adminController';
import { authenticate, authorize } from '../middleware/auth';
import { UserRole } from '../models/User';

const router = Router();

// All routes require authentication and admin role
router.use(authenticate);
router.use(authorize(UserRole.ADMIN));

// System statistics
router.get('/stats', getSystemStats);

// User management
router.get('/users', getAllUsers);
router.get('/users/:id', getUserById);
router.put('/users/:id', updateUser);
router.delete('/users/:id', deleteUser);

// Citizen data management
router.put('/citizen-data', updateCitizenDataController);

// Transaction management
router.get('/transactions', getAllTransactions);
router.post('/transactions', createTransaction);
router.delete('/transactions/:id', removeTransaction);

// Chart data management - Sector data
router.get('/sector-data', getSectorData);
router.post('/sector-data', addSectorData);
router.put('/sector-data/:id', updateSectorData);
router.delete('/sector-data/:id', deleteSectorData);

// Chart data management - Expenditure data
router.get('/expenditure-data', getExpenditureData);
router.post('/expenditure-data', addExpenditureData);
router.put('/expenditure-data/:id', updateExpenditureData);
router.delete('/expenditure-data/:id', deleteExpenditureData);

export default router;
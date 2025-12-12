import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { mockUsers } from '../config/mockData';
import {
  dataStore,
  addTransaction,
  deleteTransaction,
  updateCitizenData,
  getCitizenData,
  SectorData,
  ExpenditureData
} from '../config/dataStore';

// Get all users
export const getAllUsers = async (req: AuthRequest, res: Response) => {
  try {
    const users = mockUsers.map(user => ({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    }));
    res.json({ users, total: users.length });
  } catch (error) {
    console.error('Get all users error:', error);
    res.status(500).json({ message: 'Error fetching users' });
  }
};

// Get user by ID
export const getUserById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const user = mockUsers.find(u => u.id.toString() === id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } catch (error) {
    console.error('Get user by ID error:', error);
    res.status(500).json({ message: 'Error fetching user' });
  }
};

// Update user
export const updateUser = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { name, email, role } = req.body;
    
    const userIndex = mockUsers.findIndex(u => u.id.toString() === id);
    
    if (userIndex === -1) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Update user data
    if (name) mockUsers[userIndex].name = name;
    if (email) mockUsers[userIndex].email = email;
    if (role) mockUsers[userIndex].role = role;

    res.json({
      message: 'User updated successfully',
      user: {
        id: mockUsers[userIndex].id,
        name: mockUsers[userIndex].name,
        email: mockUsers[userIndex].email,
        role: mockUsers[userIndex].role,
      },
    });
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({ message: 'Error updating user' });
  }
};

// Delete user
export const deleteUser = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const userIndex = mockUsers.findIndex(u => u.id.toString() === id);
    
    if (userIndex === -1) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Prevent deleting admin user
    if (mockUsers[userIndex].role === 'admin') {
      return res.status(403).json({ message: 'Cannot delete admin user' });
    }

    mockUsers.splice(userIndex, 1);
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({ message: 'Error deleting user' });
  }
};

// Get system statistics
export const getSystemStats = async (req: AuthRequest, res: Response) => {
  try {
    const stats = {
      totalUsers: mockUsers.length,
      usersByRole: {
        citizen: mockUsers.filter(u => u.role === 'citizen').length,
        merchant: mockUsers.filter(u => u.role === 'merchant').length,
        government: mockUsers.filter(u => u.role === 'government').length,
        admin: mockUsers.filter(u => u.role === 'admin').length,
      },
      systemHealth: {
        status: 'healthy',
        uptime: process.uptime(),
        memory: process.memoryUsage(),
      },
    };
    res.json(stats);
  } catch (error) {
    console.error('Get system stats error:', error);
    res.status(500).json({ message: 'Error fetching system statistics' });
  }
};

// Update citizen dashboard data
export const updateCitizenDataController = async (req: AuthRequest, res: Response) => {
  try {
    const { userId, vatCashback, behaviorImprovement, nationalRanking, totalSpending, monthlyPoints } = req.body;
    
    updateCitizenData(userId, {
      vatCashback,
      behaviorImprovement,
      nationalRanking,
      totalSpending,
      monthlyPoints,
      userId,
    });
    
    res.json({
      message: 'Citizen data updated successfully',
      data: getCitizenData(userId),
    });
  } catch (error) {
    console.error('Update citizen data error:', error);
    res.status(500).json({ message: 'Error updating citizen data' });
  }
};

// Get all transactions
export const getAllTransactions = async (req: AuthRequest, res: Response) => {
  try {
    res.json({ transactions: dataStore.transactions, total: dataStore.transactions.length });
  } catch (error) {
    console.error('Get all transactions error:', error);
    res.status(500).json({ message: 'Error fetching transactions' });
  }
};

// Add new transaction
export const createTransaction = async (req: AuthRequest, res: Response) => {
  try {
    const { userId, userName, merchant, amount, category, vatAmount } = req.body;
    
    if (!userId || !merchant || !amount || !category) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const points = Math.floor(amount / 10); // 1 point per 10 SAR
    const calculatedVatAmount = vatAmount || amount * 0.15; // 15% VAT

    const newTransaction = addTransaction({
      userId: parseInt(userId),
      userName: userName || 'Unknown User',
      merchant,
      amount: parseFloat(amount),
      date: new Date().toISOString().split('T')[0],
      category,
      points,
      vatAmount: calculatedVatAmount,
    });

    res.status(201).json({
      message: 'Transaction created successfully',
      transaction: newTransaction,
    });
  } catch (error) {
    console.error('Create transaction error:', error);
    res.status(500).json({ message: 'Error creating transaction' });
  }
};

// Delete transaction
export const removeTransaction = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const success = deleteTransaction(id);
    
    if (success) {
      res.json({ message: 'Transaction deleted successfully' });
    } else {
      res.status(404).json({ message: 'Transaction not found' });
    }
  } catch (error) {
    console.error('Delete transaction error:', error);
    res.status(500).json({ message: 'Error deleting transaction' });
  }
};

// Get all sector data
export const getSectorData = async (req: AuthRequest, res: Response) => {
  try {
    res.json({ sectorData: dataStore.sectorData });
  } catch (error) {
    console.error('Get sector data error:', error);
    res.status(500).json({ message: 'Error fetching sector data' });
  }
};

// Update sector data
export const updateSectorData = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { name, nameEn, local, total } = req.body;
    
    const index = dataStore.sectorData.findIndex(s => s.id === id);
    if (index === -1) {
      return res.status(404).json({ message: 'Sector not found' });
    }
    
    dataStore.sectorData[index] = {
      ...dataStore.sectorData[index],
      ...(name && { name }),
      ...(nameEn && { nameEn }),
      ...(local !== undefined && { local }),
      ...(total !== undefined && { total }),
    };
    
    res.json({ message: 'Sector data updated successfully', sector: dataStore.sectorData[index] });
  } catch (error) {
    console.error('Update sector data error:', error);
    res.status(500).json({ message: 'Error updating sector data' });
  }
};

// Add sector data
export const addSectorData = async (req: AuthRequest, res: Response) => {
  try {
    const { name, nameEn, local, total } = req.body;
    
    const newSector = {
      id: Date.now().toString(),
      name,
      nameEn,
      local,
      total,
    };
    
    dataStore.sectorData.push(newSector);
    res.status(201).json({ message: 'Sector data added successfully', sector: newSector });
  } catch (error) {
    console.error('Add sector data error:', error);
    res.status(500).json({ message: 'Error adding sector data' });
  }
};

// Delete sector data
export const deleteSectorData = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    
    const index = dataStore.sectorData.findIndex(s => s.id === id);
    if (index === -1) {
      return res.status(404).json({ message: 'Sector not found' });
    }
    
    dataStore.sectorData.splice(index, 1);
    res.json({ message: 'Sector data deleted successfully' });
  } catch (error) {
    console.error('Delete sector data error:', error);
    res.status(500).json({ message: 'Error deleting sector data' });
  }
};

// Get all expenditure data
export const getExpenditureData = async (req: AuthRequest, res: Response) => {
  try {
    res.json({ expenditureData: dataStore.expenditureData });
  } catch (error) {
    console.error('Get expenditure data error:', error);
    res.status(500).json({ message: 'Error fetching expenditure data' });
  }
};

// Update expenditure data
export const updateExpenditureData = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { month, local, total } = req.body;
    
    const index = dataStore.expenditureData.findIndex(e => e.id === id);
    if (index === -1) {
      return res.status(404).json({ message: 'Expenditure data not found' });
    }
    
    dataStore.expenditureData[index] = {
      ...dataStore.expenditureData[index],
      ...(month && { month }),
      ...(local !== undefined && { local }),
      ...(total !== undefined && { total }),
    };
    
    res.json({ message: 'Expenditure data updated successfully', expenditure: dataStore.expenditureData[index] });
  } catch (error) {
    console.error('Update expenditure data error:', error);
    res.status(500).json({ message: 'Error updating expenditure data' });
  }
};

// Add expenditure data
export const addExpenditureData = async (req: AuthRequest, res: Response) => {
  try {
    const { month, local, total } = req.body;
    
    const newExpenditure = {
      id: Date.now().toString(),
      month,
      local,
      total,
    };
    
    dataStore.expenditureData.push(newExpenditure);
    res.status(201).json({ message: 'Expenditure data added successfully', expenditure: newExpenditure });
  } catch (error) {
    console.error('Add expenditure data error:', error);
    res.status(500).json({ message: 'Error adding expenditure data' });
  }
};

// Delete expenditure data
export const deleteExpenditureData = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    
    const index = dataStore.expenditureData.findIndex(e => e.id === id);
    if (index === -1) {
      return res.status(404).json({ message: 'Expenditure data not found' });
    }
    
    dataStore.expenditureData.splice(index, 1);
    res.json({ message: 'Expenditure data deleted successfully' });
  } catch (error) {
    console.error('Delete expenditure data error:', error);
    res.status(500).json({ message: 'Error deleting expenditure data' });
  }
};
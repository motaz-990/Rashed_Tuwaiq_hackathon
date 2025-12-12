import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { getCitizenData, getTransactionsByUserId } from '../config/dataStore';

// Citizen Dashboard Data
export const getCitizenDashboard = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ message: 'User not authenticated' });
    }

    const userIdNum = typeof userId === 'string' ? parseInt(userId) : userId;
    const citizenData = getCitizenData(userIdNum);
    const transactions = getTransactionsByUserId(userIdNum);

    const dashboardData = {
      user: req.user?.toJSON(),
      summary: {
        totalSpending: citizenData?.totalSpending || 0,
        monthlyPoints: citizenData?.monthlyPoints || 0,
        vatCashback: citizenData?.vatCashback || 0,
        transactionCount: transactions.length,
        behaviorImprovement: citizenData?.behaviorImprovement || 0,
        nationalRanking: citizenData?.nationalRanking || 0,
      },
      recentTransactions: transactions.slice(0, 5).map(t => ({
        id: t.id,
        merchant: t.merchant,
        amount: t.amount,
        date: t.date,
        category: t.category,
        points: t.points,
      })),
    };

    res.json(dashboardData);
  } catch (error) {
    console.error('Citizen dashboard error:', error);
    res.status(500).json({ message: 'Error fetching dashboard data' });
  }
};

// Transaction History
export const getTransactions = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ message: 'User not authenticated' });
    }

    const userIdNum = typeof userId === 'string' ? parseInt(userId) : userId;
    const transactions = getTransactionsByUserId(userIdNum);
    res.json({ transactions, total: transactions.length });
  } catch (error) {
    console.error('Get transactions error:', error);
    res.status(500).json({ message: 'Error fetching transactions' });
  }
};

// Placeholder: Monthly Points
export const getMonthlyPoints = async (req: AuthRequest, res: Response) => {
  try {
    // TODO: Calculate actual points from transactions
    const pointsData = {
      currentMonth: {
        points: 1542,
        spending: 15420.50,
        tier: 'Gold',
      },
      history: [
        { month: 'January 2024', points: 1542, redeemed: 0 },
        { month: 'December 2023', points: 1320, redeemed: 500 },
        { month: 'November 2023', points: 1450, redeemed: 0 },
      ],
      availableRewards: [
        { id: '1', name: '10% Discount Voucher', pointsCost: 500 },
        { id: '2', name: 'Free Delivery', pointsCost: 200 },
        { id: '3', name: 'Gift Card SAR 50', pointsCost: 1000 },
      ],
    };

    res.json(pointsData);
  } catch (error) {
    console.error('Get monthly points error:', error);
    res.status(500).json({ message: 'Error fetching points data' });
  }
};

// Placeholder: VAT Cashback Information
export const getVATCashback = async (req: AuthRequest, res: Response) => {
  try {
    // TODO: Calculate actual VAT cashback from transactions
    const cashbackData = {
      totalCashback: 231.30,
      pendingCashback: 45.60,
      lastPayment: {
        amount: 185.70,
        date: '2024-01-01',
        status: 'Completed',
      },
      monthlyBreakdown: [
        { month: 'January', vat: 285.00, cashback: 45.60, status: 'Pending' },
        { month: 'December', vat: 1158.00, cashback: 185.70, status: 'Paid' },
        { month: 'November', vat: 1095.00, cashback: 175.20, status: 'Paid' },
      ],
      eligibilityCriteria: {
        minMonthlySpending: 1000,
        cashbackPercentage: 16, // 16% of VAT (15% VAT rate)
        paymentSchedule: 'Monthly',
      },
    };

    res.json(cashbackData);
  } catch (error) {
    console.error('Get VAT cashback error:', error);
    res.status(500).json({ message: 'Error fetching cashback data' });
  }
};
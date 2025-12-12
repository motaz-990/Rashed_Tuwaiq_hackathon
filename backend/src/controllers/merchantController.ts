import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { getMerchantData, dataStore } from '../config/dataStore';

// Merchant Dashboard Data
export const getMerchantDashboard = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    // Convert userId to number if it's a string
    const merchantId = typeof userId === 'string' ? parseInt(userId) : userId;

    // Get merchant data from centralized store
    const merchantData = getMerchantData(merchantId);
    
    // Get recent transactions for this merchant
    const recentSales = dataStore.transactions
      .filter(t => t.merchant === req.user?.name)
      .slice(0, 10)
      .map(t => ({
        id: t.id,
        customer: t.userName,
        amount: t.amount,
        date: t.date,
        paymentMethod: 'Card',
      }));

    const dashboardData = {
      merchant: req.user?.toJSON(),
      summary: merchantData || {
        totalRevenue: 0,
        transactionCount: 0,
        averageTransaction: 0,
        customerCount: 0,
      },
      recentSales,
      salesTrend: [
        { date: '2024-01-01', revenue: 4200 },
        { date: '2024-01-02', revenue: 3800 },
        { date: '2024-01-03', revenue: 5100 },
      ],
    };

    res.json(dashboardData);
  } catch (error) {
    console.error('Merchant dashboard error:', error);
    res.status(500).json({ message: 'Error fetching dashboard data' });
  }
};

// Placeholder: Market Insights
export const getMarketInsights = async (req: AuthRequest, res: Response) => {
  try {
    // TODO: Implement AI-powered market insights
    const insights = {
      marketTrends: [
        {
          category: 'Electronics',
          trend: 'up',
          percentage: 15.3,
          description: 'Electronics sales increased by 15.3% this month',
        },
        {
          category: 'Fashion',
          trend: 'stable',
          percentage: 2.1,
          description: 'Fashion sales remained stable with slight growth',
        },
        {
          category: 'Groceries',
          trend: 'down',
          percentage: -5.2,
          description: 'Grocery sales decreased by 5.2% compared to last month',
        },
      ],
      competitorAnalysis: {
        yourRanking: 3,
        totalCompetitors: 15,
        marketShare: 12.5,
        topPerformers: [
          { name: 'Competitor A', marketShare: 18.2 },
          { name: 'Competitor B', marketShare: 15.7 },
          { name: 'Your Store', marketShare: 12.5 },
        ],
      },
      recommendations: [
        'Consider expanding electronics inventory based on current trends',
        'Implement loyalty program to increase customer retention',
        'Optimize pricing strategy for grocery items',
      ],
    };

    res.json(insights);
  } catch (error) {
    console.error('Get market insights error:', error);
    res.status(500).json({ message: 'Error fetching market insights' });
  }
};

// Placeholder: Purchasing Trends
export const getPurchasingTrends = async (req: AuthRequest, res: Response) => {
  try {
    // TODO: Analyze actual purchasing patterns
    const trends = {
      peakHours: [
        { hour: '10:00-11:00', transactions: 145 },
        { hour: '14:00-15:00', transactions: 132 },
        { hour: '18:00-19:00', transactions: 198 },
      ],
      popularProducts: [
        {
          id: '1',
          name: 'Product A',
          category: 'Electronics',
          unitsSold: 234,
          revenue: 23400.00,
        },
        {
          id: '2',
          name: 'Product B',
          category: 'Fashion',
          unitsSold: 189,
          revenue: 18900.00,
        },
        {
          id: '3',
          name: 'Product C',
          category: 'Home',
          unitsSold: 156,
          revenue: 15600.00,
        },
      ],
      customerDemographics: {
        ageGroups: [
          { range: '18-25', percentage: 22 },
          { range: '26-35', percentage: 35 },
          { range: '36-45', percentage: 28 },
          { range: '46+', percentage: 15 },
        ],
        spendingPatterns: {
          averageBasketSize: 3.5,
          repeatCustomerRate: 68,
          newCustomerRate: 32,
        },
      },
      seasonalTrends: [
        { season: 'Q1 2024', revenue: 125430, growth: 12.5 },
        { season: 'Q4 2023', revenue: 111493, growth: 8.3 },
        { season: 'Q3 2023', revenue: 102945, growth: 5.7 },
      ],
    };

    res.json(trends);
  } catch (error) {
    console.error('Get purchasing trends error:', error);
    res.status(500).json({ message: 'Error fetching purchasing trends' });
  }
};

// Placeholder: Sales Analytics
export const getSalesAnalytics = async (req: AuthRequest, res: Response) => {
  try {
    const { startDate, endDate } = req.query;

    // TODO: Implement date-range filtering and actual analytics
    const analytics = {
      period: {
        start: startDate || '2024-01-01',
        end: endDate || '2024-01-31',
      },
      metrics: {
        totalRevenue: 125430.75,
        totalTransactions: 1247,
        averageOrderValue: 100.58,
        conversionRate: 3.2,
      },
      paymentMethods: [
        { method: 'Credit Card', count: 687, percentage: 55.1 },
        { method: 'Debit Card', count: 435, percentage: 34.9 },
        { method: 'Cash', count: 125, percentage: 10.0 },
      ],
      topCategories: [
        { category: 'Electronics', revenue: 45230.50, percentage: 36.1 },
        { category: 'Fashion', revenue: 38120.25, percentage: 30.4 },
        { category: 'Home', revenue: 25080.00, percentage: 20.0 },
        { category: 'Other', revenue: 17000.00, percentage: 13.5 },
      ],
    };

    res.json(analytics);
  } catch (error) {
    console.error('Get sales analytics error:', error);
    res.status(500).json({ message: 'Error fetching sales analytics' });
  }
};
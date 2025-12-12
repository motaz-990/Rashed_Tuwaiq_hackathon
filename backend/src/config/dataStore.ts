// Centralized in-memory data store
// In production, this would be replaced with a database

export interface Transaction {
  id: string;
  userId: number;
  userName: string;
  merchant: string;
  amount: number;
  date: string;
  category: string;
  points: number;
  vatAmount: number;
}

export interface CitizenData {
  userId: number;
  vatCashback: number;
  behaviorImprovement: number;
  nationalRanking: number;
  totalSpending: number;
  monthlyPoints: number;
}

export interface MerchantData {
  merchantId: number;
  totalRevenue: number;
  transactionCount: number;
  averageTransaction: number;
  customerCount: number;
  marketShare: number;
  ranking: number;
}

export interface GovernmentData {
  totalRevenue: number;
  totalTransactions: number;
  activeUsers: number;
  vatCollected: number;
  economicGrowth: number;
  localProductionRate: number;
}

export interface SectorData {
  id: string;
  name: string;
  nameEn: string;
  local: number;
  total: number;
}

export interface ExpenditureData {
  id: string;
  month: string;
  local: number;
  total: number;
}

// Global data store
export const dataStore = {
  transactions: [
    {
      id: '1',
      userId: 1,
      userName: 'Citizen User',
      merchant: 'SuperMart',
      amount: 250.00,
      date: '2024-01-15',
      category: 'Groceries',
      points: 25,
      vatAmount: 37.50,
    },
    {
      id: '2',
      userId: 1,
      userName: 'Citizen User',
      merchant: 'Tech Store',
      amount: 1200.00,
      date: '2024-01-14',
      category: 'Electronics',
      points: 120,
      vatAmount: 180.00,
    },
    {
      id: '3',
      userId: 1,
      userName: 'Citizen User',
      merchant: 'Fashion Boutique',
      amount: 450.00,
      date: '2024-01-13',
      category: 'Clothing',
      points: 45,
      vatAmount: 67.50,
    },
  ] as Transaction[],

  citizenData: new Map<number, CitizenData>([
    [1, {
      userId: 1,
      vatCashback: 600.25,
      behaviorImprovement: 12,
      nationalRanking: 184,
      totalSpending: 15420.50,
      monthlyPoints: 1542,
    }],
  ]),

  merchantData: new Map<number, MerchantData>([
    [2, {
      merchantId: 2,
      totalRevenue: 125430.75,
      transactionCount: 1247,
      averageTransaction: 100.58,
      customerCount: 892,
      marketShare: 12.5,
      ranking: 3,
    }],
  ]),

  governmentData: {
    totalRevenue: 2500000.00,
    totalTransactions: 45230,
    activeUsers: 12450,
    vatCollected: 375000.00,
    economicGrowth: 3.2,
    localProductionRate: 42.5,
  } as GovernmentData,

  sectorData: [
    { id: '1', name: 'الإقليمية', nameEn: 'Regional', local: 10, total: 15 },
    { id: '2', name: 'الإدارية', nameEn: 'Administrative', local: 15, total: 22 },
    { id: '3', name: 'التجزئة', nameEn: 'Retail', local: 18, total: 28 },
    { id: '4', name: 'الإنتاجية', nameEn: 'Production', local: 20, total: 45 },
  ] as SectorData[],

  expenditureData: [
    { id: '1', month: '1/23', local: 20, total: 30 },
    { id: '2', month: '2/23', local: 25, total: 35 },
    { id: '3', month: '3/23', local: 30, total: 42 },
    { id: '4', month: '4/23', local: 35, total: 50 },
    { id: '5', month: '5/23', local: 40, total: 58 },
    { id: '6', month: '6/23', local: 45, total: 65 },
    { id: '7', month: '7/23', local: 50, total: 72 },
    { id: '8', month: '8/23', local: 55, total: 80 },
    { id: '9', month: '9/23', local: 58, total: 85 },
    { id: '10', month: '10/23', local: 62, total: 92 },
    { id: '11', month: '11/23', local: 68, total: 100 },
    { id: '12', month: '12/23', local: 75, total: 110 },
  ] as ExpenditureData[],
};

// Helper functions
export const getTransactionsByUserId = (userId: number): Transaction[] => {
  return dataStore.transactions.filter(t => t.userId === userId);
};

export const getCitizenData = (userId: number): CitizenData | undefined => {
  return dataStore.citizenData.get(userId);
};

export const updateCitizenData = (userId: number, data: Partial<CitizenData>): void => {
  const existing = dataStore.citizenData.get(userId) || {
    userId,
    vatCashback: 0,
    behaviorImprovement: 0,
    nationalRanking: 0,
    totalSpending: 0,
    monthlyPoints: 0,
  };
  dataStore.citizenData.set(userId, { ...existing, ...data });
};

export const addTransaction = (transaction: Omit<Transaction, 'id'>): Transaction => {
  const newTransaction = {
    ...transaction,
    id: Date.now().toString(),
  };
  dataStore.transactions.push(newTransaction);
  
  // Update citizen data
  const citizenData = getCitizenData(transaction.userId);
  if (citizenData) {
    citizenData.totalSpending += transaction.amount;
    citizenData.monthlyPoints += transaction.points;
    citizenData.vatCashback += transaction.vatAmount * 0.16; // 16% cashback
  }
  
  return newTransaction;
};

export const deleteTransaction = (id: string): boolean => {
  const index = dataStore.transactions.findIndex(t => t.id === id);
  if (index !== -1) {
    const transaction = dataStore.transactions[index];
    
    // Update citizen data
    const citizenData = getCitizenData(transaction.userId);
    if (citizenData) {
      citizenData.totalSpending -= transaction.amount;
      citizenData.monthlyPoints -= transaction.points;
      citizenData.vatCashback -= transaction.vatAmount * 0.16;
    }
    
    dataStore.transactions.splice(index, 1);
    return true;
  }
  return false;
};

// Merchant data helpers
export const getMerchantData = (merchantId: number): MerchantData | undefined => {
  return dataStore.merchantData.get(merchantId);
};

export const updateMerchantData = (merchantId: number, data: Partial<MerchantData>): void => {
  const existing = dataStore.merchantData.get(merchantId) || {
    merchantId,
    totalRevenue: 0,
    transactionCount: 0,
    averageTransaction: 0,
    customerCount: 0,
    marketShare: 0,
    ranking: 0,
  };
  dataStore.merchantData.set(merchantId, { ...existing, ...data });
};

// Government data helpers
export const getGovernmentData = (): GovernmentData => {
  return dataStore.governmentData;
};

export const updateGovernmentData = (data: Partial<GovernmentData>): void => {
  dataStore.governmentData = { ...dataStore.governmentData, ...data };
};

// Calculate aggregated merchant data from transactions
export const calculateMerchantMetrics = (merchantId: number): MerchantData => {
  const merchantTransactions = dataStore.transactions.filter(t => t.userId === merchantId);
  const totalRevenue = merchantTransactions.reduce((sum, t) => sum + t.amount, 0);
  const transactionCount = merchantTransactions.length;
  const averageTransaction = transactionCount > 0 ? totalRevenue / transactionCount : 0;
  
  return {
    merchantId,
    totalRevenue,
    transactionCount,
    averageTransaction,
    customerCount: new Set(merchantTransactions.map(t => t.userId)).size,
    marketShare: 12.5, // This would be calculated based on total market
    ranking: 3, // This would be calculated based on comparison with other merchants
  };
};
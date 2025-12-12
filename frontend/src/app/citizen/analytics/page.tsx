'use client';

import ProtectedRoute from '@/components/ProtectedRoute';
import { UserRole } from '@/types';
import { useAuth } from '@/contexts/AuthContext';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';

interface Transaction {
  id: string;
  merchant: string;
  amount: number;
  date: string;
  category: string;
  points: number;
}

export default function CitizenAnalytics() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        setLoading(true);
        const response = await api.get('/citizen/transactions');
        setTransactions(response.data.transactions || []);
        setError('');
      } catch (err: any) {
        console.error('Error fetching transactions:', err);
        setError('فشل تحميل البيانات | Failed to load data');
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  if (loading) {
    return (
      <ProtectedRoute allowedRoles={[UserRole.CITIZEN]}>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center" dir="rtl">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
            <p className="mt-4 text-gray-600">جاري التحميل... | Loading...</p>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute allowedRoles={[UserRole.CITIZEN]}>
      <div className="min-h-screen bg-gray-50 flex flex-col" dir="rtl">
        {/* Header */}
        <header className="bg-white shadow-sm px-4 py-4">
          <div className="flex items-center justify-between">
            <button onClick={() => router.back()} className="p-2">
              <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            <div className="text-center">
              <div className="text-xl font-bold text-gray-900">التحليلات | Analytics</div>
            </div>
            
            <button 
              onClick={logout}
              className="p-2"
              title="تسجيل الخروج | Logout"
            >
              <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 px-4 py-6 pb-20">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            المعاملات الأخيرة | Recent Transactions
          </h2>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          {/* Transactions List */}
          <div className="space-y-3">
            {transactions.length === 0 ? (
              <div className="bg-white rounded-lg shadow-sm p-6 text-center">
                <p className="text-gray-500">لا توجد معاملات | No transactions found</p>
              </div>
            ) : (
              transactions.map((transaction) => (
                <div key={transaction.id} className="bg-white rounded-lg shadow-sm p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">{transaction.merchant}</h3>
                      <p className="text-sm text-gray-500">{transaction.category}</p>
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-gray-900">{transaction.amount.toFixed(2)} ر.س</p>
                      <p className="text-sm text-blue-600">+{transaction.points} نقطة</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center text-xs text-gray-500">
                    <span>{new Date(transaction.date).toLocaleDateString('ar-SA')}</span>
                    <span className="px-2 py-1 bg-gray-100 rounded">معاملة مكتملة</span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Summary Card */}
          <div className="mt-6 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg shadow-md p-6 text-white">
            <h3 className="text-lg font-semibold mb-4">ملخص الشهر | Monthly Summary</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm opacity-90">إجمالي المعاملات</p>
                <p className="text-2xl font-bold">{transactions.length}</p>
              </div>
              <div>
                <p className="text-sm opacity-90">إجمالي النقاط</p>
                <p className="text-2xl font-bold">
                  {transactions.reduce((sum, t) => sum + t.points, 0)}
                </p>
              </div>
            </div>
          </div>
        </main>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3">
          <div className="flex justify-around items-center">
            <button 
              onClick={() => router.push('/citizen/dashboard')}
              className="flex flex-col items-center gap-1 text-gray-600"
            >
              <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
              </svg>
              <span className="text-xs">الرئيسية</span>
            </button>
            
            <button 
              onClick={() => router.push('/citizen/analytics')}
              className="flex flex-col items-center gap-1 text-blue-500"
            >
              <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                <path d="M11 2v20c-5.07-.5-9-4.79-9-10s3.93-9.5 9-10zm2.03 0v8.99H22c-.47-4.74-4.24-8.52-8.97-8.99zm0 11.01V22c4.74-.47 8.5-4.25 8.97-8.99h-8.97z" />
              </svg>
              <span className="text-xs">التحليلات</span>
            </button>
            
            <button 
              onClick={() => router.push('/citizen/profile')}
              className="flex flex-col items-center gap-1 text-gray-600"
            >
              <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
              <span className="text-xs">الملف الشخصي</span>
            </button>
          </div>
        </nav>
      </div>
    </ProtectedRoute>
  );
}
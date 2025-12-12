'use client';

import ProtectedRoute from '@/components/ProtectedRoute';
import { UserRole } from '@/types';
import { useAuth } from '@/contexts/AuthContext';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';

interface DashboardData {
  user: any;
  summary: {
    totalSpending: number;
    monthlyPoints: number;
    vatCashback: number;
    transactionCount: number;
    behaviorImprovement: number;
    nationalRanking: number;
  };
}

export default function CitizenDashboard() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const response = await api.get('/citizen/dashboard');
        setDashboardData(response.data);
        setError('');
      } catch (err: any) {
        console.error('Error fetching dashboard data:', err);
        setError('فشل تحميل البيانات | Failed to load data');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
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

  if (error) {
    return (
      <ProtectedRoute allowedRoles={[UserRole.CITIZEN]}>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center" dir="rtl">
          <div className="text-center">
            <p className="text-red-600">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
            >
              إعادة المحاولة | Retry
            </button>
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
            <button className="p-2">
              <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-500">شد</div>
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
        <main className="flex-1 px-4 py-6 space-y-4 pb-20">
          {/* Greeting */}
          <h1 className="text-2xl font-bold text-gray-900 text-center mb-6">
            حياك {user?.name || 'اسماعيل'}
          </h1>

          {/* VAT Refund Card */}
          <div className="bg-white rounded-2xl shadow-md p-6 text-center">
            <p className="text-gray-700 text-sm mb-2">مبلغ الضريبة المسترد لوحدا الشهر:</p>
            <div className="flex items-center justify-center gap-2">
              <span className="text-5xl font-bold text-blue-500">
                {dashboardData?.summary.vatCashback.toFixed(2) || '0.00'}
              </span>
              <span className="text-3xl text-gray-800">ر.س</span>
            </div>
          </div>

          {/* Behavior Improvement Card */}
          <div className="bg-white rounded-2xl shadow-md p-6 text-center">
            <p className="text-gray-700 text-sm mb-2">نسبة التحسن في سلوكك:</p>
            <div className="flex items-center justify-center gap-2">
              <span className="text-5xl font-bold text-blue-500">
                {dashboardData?.summary.behaviorImprovement || 0}
              </span>
              <span className="text-3xl text-gray-800">%</span>
            </div>
            <p className="text-gray-600 text-xs mt-2">عن الشهر الماضي</p>
          </div>

          {/* National Ranking Card */}
          <div className="bg-white rounded-2xl shadow-md p-6 text-center">
            <p className="text-gray-700 text-sm mb-2">تصنيفك الوطني:</p>
            <div className="flex items-center justify-center gap-2">
              <span className="text-5xl font-bold text-blue-500">
                {dashboardData?.summary.nationalRanking || 0}
              </span>
            </div>
            <p className="text-gray-600 text-xs mt-2">في منطقتك</p>
          </div>
        </main>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3 safe-area-inset-bottom">
          <div className="flex justify-around items-center">
            <button 
              onClick={() => router.push('/citizen/dashboard')}
              className="flex flex-col items-center gap-1 text-blue-500"
            >
              <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
              </svg>
              <span className="text-xs">الرئيسية</span>
            </button>
            
            <button 
              onClick={() => router.push('/citizen/analytics')}
              className="flex flex-col items-center gap-1 text-gray-600"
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
'use client';

import ProtectedRoute from '@/components/ProtectedRoute';
import { UserRole } from '@/types';
import { useAuth } from '@/contexts/AuthContext';
import { useState, useEffect } from 'react';
import api from '@/lib/api';

export default function GovernmentDashboard() {
  const { user, logout } = useAuth();
  const [timePeriod, setTimePeriod] = useState('YTD');
  const [region, setRegion] = useState('all');
  const [ageGroup, setAgeGroup] = useState('all');
  const [gender, setGender] = useState('all');
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [sectorData, setSectorData] = useState<any[]>([]);
  const [expenditureData, setExpenditureData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await api.get('/government/dashboard');
      setDashboardData(response.data);
      setSectorData(response.data.sectorData || []);
      setExpenditureData(response.data.expenditureData || []);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <ProtectedRoute allowedRoles={[UserRole.GOVERNMENT]}>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
            <p className="mt-4 text-gray-600">جاري التحميل...</p>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute allowedRoles={[UserRole.GOVERNMENT]}>
      <div className="min-h-screen bg-gray-50" dir="rtl">
        {/* Header */}
        <nav className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center gap-4">
                <div className="text-orange-500 text-2xl font-bold">
                  <div className="flex flex-col items-center">
                    <span>شد</span>
                    <span className="text-sm">↓</span>
                    <span className="text-sm">حكومة</span>
                  </div>
                </div>
                <h1 className="text-xl font-bold text-gray-900">لوحة التحكم</h1>
                <a href="#" className="text-blue-600 hover:text-blue-800">التقارير</a>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-700">{user?.name || 'User'}</span>
                <button
                  onClick={logout}
                  className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
                  title="تسجيل الخروج"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                </button>
                <button
                  className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
                  title="الإعدادات"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </nav>

        <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {/* Region Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">المنطقة</label>
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">تحديد الكل ▼</option>
                  <option value="riyadh">الرياض</option>
                  <option value="jeddah">جدة</option>
                  <option value="dammam">الدمام</option>
                </select>
              </div>

              {/* Age Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">العمر</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="من"
                    className="w-1/2 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    placeholder="الى"
                    className="w-1/2 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Gender Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">الجنس</label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">تحديد الكل ▼</option>
                  <option value="male">ذكر</option>
                  <option value="female">أنثى</option>
                </select>
              </div>

              {/* Empty column for spacing */}
              <div></div>

              {/* Time Period Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 invisible">Period</label>
                <select
                  value={timePeriod}
                  onChange={(e) => setTimePeriod(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">تحديد الكل ▼</option>
                  <option value="D">يومي (D)</option>
                  <option value="W">أسبوعي (W)</option>
                  <option value="Q">ربع سنوي (Q)</option>
                  <option value="YTD">من بداية العام (YTD)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Sector Spending Chart */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-gray-900">الاستهلاك بالقطاعات</h2>
                <div className="flex gap-4">
                  <button
                    className={`px-4 py-2 rounded-full text-sm ${
                      timePeriod === 'D' ? 'bg-gray-300 text-gray-700' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    D
                  </button>
                  <button
                    className={`px-4 py-2 rounded-full text-sm ${
                      timePeriod === 'W' ? 'bg-gray-300 text-gray-700' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    W
                  </button>
                  <button
                    className={`px-4 py-2 rounded-full text-sm ${
                      timePeriod === 'Q' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    Q
                  </button>
                  <button
                    className={`px-4 py-2 rounded-full text-sm ${
                      timePeriod === 'YTD' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    YTD
                  </button>
                </div>
              </div>

              {/* Legend */}
              <div className="flex justify-center gap-6 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-600"></div>
                  <span className="text-sm text-gray-600">المحلي</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                  <span className="text-sm text-gray-600">الكلي</span>
                </div>
              </div>

              {/* Bar Chart */}
              <div className="relative h-64">
                {sectorData.length > 0 ? (
                  <div className="absolute inset-0 flex items-end justify-around gap-4 px-4">
                    {sectorData.map((sector, index) => (
                    <div key={index} className="flex-1 flex flex-col items-center">
                      <div className="w-full flex flex-col items-center gap-1 mb-2">
                        <div
                          className="w-full bg-orange-500 rounded-t"
                          style={{ height: `${(sector.total / 50) * 200}px` }}
                        ></div>
                        <div
                          className="w-full bg-green-600 rounded-t"
                          style={{ height: `${(sector.local / 50) * 200}px`, marginTop: `-${(sector.local / 50) * 200}px` }}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-600 text-center mt-2">{sector.name}</span>
                    </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-500">
                    لا توجد بيانات
                  </div>
                )}
                {/* Y-axis labels */}
                {sectorData.length > 0 && (
                  <div className="absolute right-0 top-0 bottom-0 flex flex-col justify-between text-xs text-gray-500 pr-2">
                    <span>50</span>
                    <span>40</span>
                    <span>30</span>
                    <span>20</span>
                    <span>10</span>
                    <span>0</span>
                  </div>
                )}
              </div>
            </div>

            {/* Expenditure Over Time Chart */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-gray-900">المصروفات</h2>
                <div className="flex gap-4">
                  <button
                    className={`px-4 py-2 rounded-full text-sm ${
                      timePeriod === 'D' ? 'bg-gray-300 text-gray-700' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    D
                  </button>
                  <button
                    className={`px-4 py-2 rounded-full text-sm ${
                      timePeriod === 'W' ? 'bg-gray-300 text-gray-700' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    W
                  </button>
                  <button
                    className={`px-4 py-2 rounded-full text-sm ${
                      timePeriod === 'Q' ? 'bg-gray-300 text-gray-700' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    Q
                  </button>
                  <button
                    className={`px-4 py-2 rounded-full text-sm ${
                      timePeriod === 'YTD' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    YTD
                  </button>
                </div>
              </div>

              {/* Legend */}
              <div className="flex justify-center gap-6 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-600"></div>
                  <span className="text-sm text-gray-600">المحلي</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                  <span className="text-sm text-gray-600">الكلي</span>
                </div>
              </div>

              {/* Area Chart */}
              <div className="relative h-64">
                <svg className="w-full h-full" viewBox="0 0 600 250" preserveAspectRatio="none">
                  {/* Grid lines */}
                  <line x1="0" y1="0" x2="600" y2="0" stroke="#e5e7eb" strokeWidth="1" />
                  <line x1="0" y1="50" x2="600" y2="50" stroke="#e5e7eb" strokeWidth="1" />
                  <line x1="0" y1="100" x2="600" y2="100" stroke="#e5e7eb" strokeWidth="1" />
                  <line x1="0" y1="150" x2="600" y2="150" stroke="#e5e7eb" strokeWidth="1" />
                  <line x1="0" y1="200" x2="600" y2="200" stroke="#e5e7eb" strokeWidth="1" />

                  {/* Total area (orange) */}
                  <path
                    d={`M 0 ${250 - expenditureData[0].total * 2} ${expenditureData
                      .map((d, i) => `L ${(i * 600) / 11} ${250 - d.total * 2}`)
                      .join(' ')} L 600 250 L 0 250 Z`}
                    fill="#fb923c"
                    opacity="0.6"
                  />

                  {/* Local area (green) */}
                  <path
                    d={`M 0 ${250 - expenditureData[0].local * 2} ${expenditureData
                      .map((d, i) => `L ${(i * 600) / 11} ${250 - d.local * 2}`)
                      .join(' ')} L 600 250 L 0 250 Z`}
                    fill="#16a34a"
                    opacity="0.6"
                  />
                </svg>

                {/* Y-axis labels */}
                <div className="absolute right-0 top-0 bottom-0 flex flex-col justify-between text-xs text-gray-500 pr-2">
                  <span>140</span>
                  <span>120</span>
                  <span>100</span>
                  <span>80</span>
                  <span>60</span>
                  <span>40</span>
                  <span>20</span>
                  <span>0</span>
                </div>

                {/* X-axis labels */}
                <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-500 px-4">
                  {expenditureData.map((d, i) => (
                    <span key={i} className="transform -rotate-45 origin-top-right">
                      {d.month}
                    </span>
                  ))}
                </div>
              </div>
              <div className="text-xs text-gray-500 mt-2">Billion SAR</div>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
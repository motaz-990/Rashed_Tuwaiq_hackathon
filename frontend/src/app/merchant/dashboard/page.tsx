'use client';

import ProtectedRoute from '@/components/ProtectedRoute';
import { UserRole } from '@/types';
import { useAuth } from '@/contexts/AuthContext';

export default function MerchantDashboard() {
  const { user, logout } = useAuth();

  return (
    <ProtectedRoute allowedRoles={[UserRole.MERCHANT]}>
      <div className="min-h-screen bg-gray-50" dir="rtl">
        <nav className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <h1 className="text-xl font-bold text-gray-900">لوحة التاجر | Merchant Dashboard</h1>
              </div>
              <div className="flex items-center space-x-4 space-x-reverse">
                <span className="text-sm text-gray-700">{user?.name}</span>
                <button
                  onClick={logout}
                  className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  تسجيل الخروج | Logout
                </button>
              </div>
            </div>
          </div>
        </nav>

        <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-1">
                      <dt className="text-sm font-medium text-gray-500 truncate">إجمالي الإيرادات | Total Revenue</dt>
                      <dd className="mt-1 text-3xl font-semibold text-gray-900">125,430 ر.س</dd>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-1">
                      <dt className="text-sm font-medium text-gray-500 truncate">المعاملات | Transactions</dt>
                      <dd className="mt-1 text-3xl font-semibold text-gray-900">1,247</dd>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-1">
                      <dt className="text-sm font-medium text-gray-500 truncate">متوسط المعاملة | Avg Transaction</dt>
                      <dd className="mt-1 text-3xl font-semibold text-gray-900">100 ر.س</dd>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-1">
                      <dt className="text-sm font-medium text-gray-500 truncate">العملاء | Customers</dt>
                      <dd className="mt-1 text-3xl font-semibold text-gray-900">892</dd>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="bg-white shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                    رؤى السوق | Market Insights
                  </h3>
                  <div className="space-y-4">
                    <div className="border-r-4 border-green-500 pr-4">
                      <p className="text-sm font-medium text-gray-900">الإلكترونيات | Electronics</p>
                      <p className="text-xs text-gray-500">اتجاه صاعد +15.3% | Trend: Up +15.3%</p>
                    </div>
                    <div className="border-r-4 border-blue-500 pr-4">
                      <p className="text-sm font-medium text-gray-900">الأزياء | Fashion</p>
                      <p className="text-xs text-gray-500">مستقر +2.1% | Stable +2.1%</p>
                    </div>
                    <div className="border-r-4 border-red-500 pr-4">
                      <p className="text-sm font-medium text-gray-900">البقالة | Groceries</p>
                      <p className="text-xs text-gray-500">اتجاه هابط -5.2% | Trend: Down -5.2%</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                    أوقات الذروة | Peak Hours
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">10:00-11:00</span>
                      <span className="text-sm font-semibold text-gray-900">145 معاملة</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">14:00-15:00</span>
                      <span className="text-sm font-semibold text-gray-900">132 معاملة</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">18:00-19:00</span>
                      <span className="text-sm font-semibold text-green-600">198 معاملة</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 bg-white shadow rounded-lg">
              <div className="px-4 py-5 sm:p-6">
                <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                  المبيعات الأخيرة | Recent Sales
                </h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">العميل | Customer</th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">المبلغ | Amount</th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">التاريخ | Date</th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الطريقة | Method</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">عميل مجهول | Anonymous</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">250 ر.س</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">2024-01-15</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">بطاقة | Card</td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">عميل مجهول | Anonymous</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">1,200 ر.س</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">2024-01-15</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">بطاقة | Card</td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">عميل مجهول | Anonymous</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">450 ر.س</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">2024-01-14</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">نقدي | Cash</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
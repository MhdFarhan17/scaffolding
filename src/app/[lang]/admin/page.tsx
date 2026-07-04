'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Loader2, TrendingUp, Users, ShoppingCart, Package } from 'lucide-react';

export default function AdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    pendingOrders: 0,
  });
  const [recentOrders, setRecentOrders] = useState<any[]>([]);

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        // Fetch stats
        const { data: orders, error } = await supabase
          .from('orders')
          .select('*')
          .order('created_at', { ascending: false });

        if (orders) {
          const totalRevenue = orders.reduce((sum, order) => sum + (Number(order.total_price) || 0), 0);
          const pendingOrders = orders.filter(o => o.status === 'Pending').length;
          
          setStats({
            totalOrders: orders.length,
            totalRevenue,
            pendingOrders,
          });

          setRecentOrders(orders.slice(0, 5));
        }
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="w-8 h-8 text-construction-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-charcoal-900 p-6 rounded-2xl shadow-sm border border-charcoal-200 dark:border-charcoal-800 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
            <ShoppingCart className="w-7 h-7" />
          </div>
          <div>
            <p className="text-sm font-bold text-charcoal-500 dark:text-charcoal-400">Total Orders</p>
            <p className="text-2xl font-black text-charcoal-900 dark:text-white">{stats.totalOrders}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-charcoal-900 p-6 rounded-2xl shadow-sm border border-charcoal-200 dark:border-charcoal-800 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400">
            <TrendingUp className="w-7 h-7" />
          </div>
          <div>
            <p className="text-sm font-bold text-charcoal-500 dark:text-charcoal-400">Total Revenue</p>
            <p className="text-2xl font-black text-charcoal-900 dark:text-white">Rp {stats.totalRevenue.toLocaleString('id-ID')}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-charcoal-900 p-6 rounded-2xl shadow-sm border border-charcoal-200 dark:border-charcoal-800 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-600 dark:text-orange-400">
            <Package className="w-7 h-7" />
          </div>
          <div>
            <p className="text-sm font-bold text-charcoal-500 dark:text-charcoal-400">Pending Orders</p>
            <p className="text-2xl font-black text-charcoal-900 dark:text-white">{stats.pendingOrders}</p>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white dark:bg-charcoal-900 rounded-2xl shadow-sm border border-charcoal-200 dark:border-charcoal-800 overflow-hidden">
        <div className="p-6 border-b border-charcoal-200 dark:border-charcoal-800 flex justify-between items-center">
          <h3 className="text-lg font-bold text-charcoal-900 dark:text-white">Recent Orders</h3>
          <a href="/id/admin/orders" className="text-sm font-bold text-construction-600 hover:text-construction-700 dark:text-construction-500">View All</a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-charcoal-50 dark:bg-charcoal-950/50 text-charcoal-500 dark:text-charcoal-400 text-sm uppercase tracking-wider">
                <th className="p-4 font-bold">Order ID</th>
                <th className="p-4 font-bold">Customer</th>
                <th className="p-4 font-bold">Date</th>
                <th className="p-4 font-bold">Status</th>
                <th className="p-4 font-bold text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-charcoal-100 dark:divide-charcoal-800">
              {recentOrders.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-charcoal-500">No orders yet.</td>
                </tr>
              ) : (
                recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-charcoal-50 dark:hover:bg-charcoal-800/50 transition-colors">
                    <td className="p-4 font-medium text-charcoal-900 dark:text-white">{order.order_number}</td>
                    <td className="p-4">
                      <div className="font-bold text-charcoal-900 dark:text-white">{order.customer_name}</div>
                      <div className="text-sm text-charcoal-500">{order.phone}</div>
                    </td>
                    <td className="p-4 text-charcoal-600 dark:text-charcoal-300">
                      {new Date(order.created_at).toLocaleDateString('id-ID')}
                    </td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        order.status === 'Pending' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' :
                        order.status === 'Active' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                        'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="p-4 text-right font-bold text-charcoal-900 dark:text-white">
                      Rp {Number(order.total_price).toLocaleString('id-ID')}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

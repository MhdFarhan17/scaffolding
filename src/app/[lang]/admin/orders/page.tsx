'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Loader2, Search, Filter, CheckCircle, Clock, Check } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminOrders() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    fetchOrders();
  }, []);

  async function fetchOrders() {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('orders')
        .select(`
          *,
          order_items (*)
        `)
        .order('created_at', { ascending: false });

      if (data) {
        setOrders(data);
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  }

  const updateOrderStatus = async (orderId: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('orders')
        .update({ status: newStatus })
        .eq('id', orderId);

      if (error) throw error;
      
      toast.success(`Order status updated to ${newStatus}`);
      fetchOrders(); // refresh data
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.order_number.toLowerCase().includes(searchTerm.toLowerCase()) || 
      order.customer_name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
        <div className="relative w-full md:w-96">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-charcoal-400" />
          </div>
          <input
            type="text"
            placeholder="Search by Order ID or Customer Name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-charcoal-200 dark:border-charcoal-700 rounded-xl leading-5 bg-white dark:bg-charcoal-900 text-charcoal-900 dark:text-white placeholder-charcoal-500 focus:outline-none focus:ring-2 focus:ring-construction-500 sm:text-sm transition-all shadow-sm"
          />
        </div>
        
        <div className="flex items-center gap-2 w-full md:w-auto">
          <Filter className="h-5 w-5 text-charcoal-500" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="block w-full py-2 px-3 border border-charcoal-200 dark:border-charcoal-700 rounded-xl bg-white dark:bg-charcoal-900 text-charcoal-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-construction-500 sm:text-sm shadow-sm"
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Active">Active</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>

      {/* Orders List */}
      {loading ? (
        <div className="flex h-64 items-center justify-center bg-white dark:bg-charcoal-900 rounded-2xl border border-charcoal-200 dark:border-charcoal-800">
          <Loader2 className="w-8 h-8 text-construction-500 animate-spin" />
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.length === 0 ? (
            <div className="text-center py-12 bg-white dark:bg-charcoal-900 rounded-2xl border border-charcoal-200 dark:border-charcoal-800">
              <p className="text-charcoal-500 font-medium">No orders found matching your criteria.</p>
            </div>
          ) : (
            filteredOrders.map((order) => (
              <div key={order.id} className="bg-white dark:bg-charcoal-900 rounded-2xl shadow-sm border border-charcoal-200 dark:border-charcoal-800 overflow-hidden flex flex-col md:flex-row">
                
                {/* Order Summary Column */}
                <div className="p-6 border-b md:border-b-0 md:border-r border-charcoal-100 dark:border-charcoal-800 md:w-1/3 bg-charcoal-50/50 dark:bg-charcoal-900/50">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-black text-lg text-charcoal-900 dark:text-white">{order.order_number}</h3>
                      <p className="text-sm text-charcoal-500">{new Date(order.created_at).toLocaleString('id-ID')}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        order.status === 'Pending' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' :
                        order.status === 'Active' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                        'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                      }`}>
                        {order.status}
                    </span>
                  </div>
                  
                  <div className="space-y-2 mb-6 text-sm">
                    <p><span className="font-bold text-charcoal-700 dark:text-charcoal-300">Customer:</span> {order.customer_name} {order.company_name ? `(${order.company_name})` : ''}</p>
                    <p><span className="font-bold text-charcoal-700 dark:text-charcoal-300">Phone:</span> {order.phone}</p>
                    <p><span className="font-bold text-charcoal-700 dark:text-charcoal-300">Address:</span> {order.address}</p>
                    <p><span className="font-bold text-charcoal-700 dark:text-charcoal-300">Start Date:</span> {order.start_date}</p>
                    <p><span className="font-bold text-charcoal-700 dark:text-charcoal-300">Duration:</span> {order.rental_duration_days} Days</p>
                  </div>
                  
                  <div className="mt-auto">
                    <p className="text-sm text-charcoal-500 mb-1">Total Estimated</p>
                    <p className="text-2xl font-black text-construction-600 dark:text-construction-500">Rp {Number(order.total_price).toLocaleString('id-ID')}</p>
                  </div>
                </div>

                {/* Items & Actions Column */}
                <div className="p-6 md:w-2/3 flex flex-col">
                  <h4 className="font-bold text-charcoal-900 dark:text-white mb-4">Ordered Items</h4>
                  <div className="flex-1 overflow-y-auto max-h-48 border border-charcoal-100 dark:border-charcoal-800 rounded-xl p-2 mb-4 bg-charcoal-50/30 dark:bg-charcoal-950/30">
                    <ul className="space-y-2">
                      {order.order_items?.map((item: any) => (
                        <li key={item.id} className="flex justify-between items-center p-2 rounded-lg hover:bg-white dark:hover:bg-charcoal-900 transition-colors">
                          <div>
                            <p className="font-bold text-sm text-charcoal-800 dark:text-charcoal-200">{item.product_name}</p>
                            <p className="text-xs text-charcoal-500">{item.quantity} units x Rp {Number(item.price_per_day).toLocaleString('id-ID')}/day</p>
                          </div>
                          <p className="font-bold text-sm text-charcoal-900 dark:text-white">
                            Rp {(item.quantity * item.price_per_day * order.rental_duration_days).toLocaleString('id-ID')}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-charcoal-100 dark:border-charcoal-800">
                    {order.status !== 'Pending' && (
                      <button 
                        onClick={() => updateOrderStatus(order.id, 'Pending')}
                        className="px-4 py-2 bg-charcoal-100 text-charcoal-700 dark:bg-charcoal-800 dark:text-charcoal-300 rounded-lg text-sm font-bold hover:bg-charcoal-200 dark:hover:bg-charcoal-700 transition-colors"
                      >
                        Mark Pending
                      </button>
                    )}
                    {order.status !== 'Active' && (
                      <button 
                        onClick={() => updateOrderStatus(order.id, 'Active')}
                        className="px-4 py-2 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 rounded-lg text-sm font-bold hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors flex items-center gap-2"
                      >
                        <Clock className="w-4 h-4" /> Mark Active
                      </button>
                    )}
                    {order.status !== 'Completed' && (
                      <button 
                        onClick={() => updateOrderStatus(order.id, 'Completed')}
                        className="px-4 py-2 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 rounded-lg text-sm font-bold hover:bg-green-200 dark:hover:bg-green-900/50 transition-colors flex items-center gap-2"
                      >
                        <CheckCircle className="w-4 h-4" /> Mark Completed
                      </button>
                    )}
                  </div>
                </div>

              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

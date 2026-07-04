'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Loader2, Plus, Edit, Trash2, Package } from 'lucide-react';
import Image from 'next/image';
import toast from 'react-hot-toast';

export default function AdminProducts() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (data) {
        setProducts(data);
      }
    } catch (error) {
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-black text-charcoal-900 dark:text-white">Products Management</h2>
          <p className="text-charcoal-500 dark:text-charcoal-400 text-sm mt-1">Manage your scaffolding inventory and pricing.</p>
        </div>
        <button className="flex items-center gap-2 bg-construction-500 hover:bg-construction-400 text-charcoal-950 px-4 py-2.5 rounded-xl font-bold transition-all hover:scale-105 active:scale-95 shadow-md shadow-construction-500/20">
          <Plus className="w-5 h-5" />
          Add Product
        </button>
      </div>

      <div className="bg-white dark:bg-charcoal-900 rounded-2xl shadow-sm border border-charcoal-200 dark:border-charcoal-800 overflow-hidden">
        {loading ? (
          <div className="flex h-64 items-center justify-center">
            <Loader2 className="w-8 h-8 text-construction-500 animate-spin" />
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-center px-4">
            <div className="w-16 h-16 bg-charcoal-50 dark:bg-charcoal-800 rounded-full flex items-center justify-center mb-4">
              <Package className="w-8 h-8 text-charcoal-400" />
            </div>
            <h3 className="text-lg font-bold text-charcoal-900 dark:text-white mb-2">No Products Found</h3>
            <p className="text-charcoal-500 max-w-sm mx-auto">Your database is currently empty. Add some products to start renting them out or check if the mock data script has run.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-charcoal-50 dark:bg-charcoal-950/50 text-charcoal-500 dark:text-charcoal-400 text-sm uppercase tracking-wider">
                  <th className="p-4 font-bold">Product</th>
                  <th className="p-4 font-bold">Category</th>
                  <th className="p-4 font-bold">Price / Day</th>
                  <th className="p-4 font-bold">Stock</th>
                  <th className="p-4 font-bold">Status</th>
                  <th className="p-4 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal-100 dark:divide-charcoal-800">
                {products.map((product) => {
                  let rawUrl = product.image_url;
                  if (rawUrl && rawUrl.includes('sampel-produk.jpg')) {
                    rawUrl = 'https://pjsuotdulrodtiddbawr.supabase.co/storage/v1/object/public/products/sampel-produk.jpg';
                  }
                  const imageUrl = (!rawUrl || (!rawUrl.startsWith('http') && !rawUrl.startsWith('/'))) ? `/${rawUrl || 'placeholder.jpg'}` : rawUrl;

                  return (
                    <tr key={product.id} className="hover:bg-charcoal-50 dark:hover:bg-charcoal-800/50 transition-colors">
                      <td className="p-4 flex items-center gap-4">
                        <div className="relative w-12 h-12 rounded-lg bg-charcoal-100 dark:bg-charcoal-800 overflow-hidden border border-charcoal-200 dark:border-charcoal-700 flex-shrink-0">
                          {imageUrl && (
                            <Image src={imageUrl} alt={product.name} fill unoptimized sizes="48px" className="object-cover" />
                          )}
                        </div>
                        <div className="font-bold text-charcoal-900 dark:text-white max-w-[200px] truncate" title={product.name}>
                          {product.name}
                        </div>
                      </td>
                      <td className="p-4 text-charcoal-600 dark:text-charcoal-300">
                        {product.category}
                      </td>
                      <td className="p-4 font-bold text-charcoal-900 dark:text-white">
                        Rp {Number(product.price_per_day).toLocaleString('id-ID')}
                      </td>
                      <td className="p-4 text-charcoal-600 dark:text-charcoal-300">
                        {product.stock} units
                      </td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          product.available 
                            ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                            : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                        }`}>
                          {product.available ? 'Available' : 'Out of Stock'}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

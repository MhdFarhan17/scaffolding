'use client';

import { useState } from 'react';
import { useCartStore } from '@/store/useCartStore';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus, ShoppingCart, CheckSquare, Square } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import toast from 'react-hot-toast';

export default function CartDrawer({ dict, lang }: { dict: any, lang: string }) {
  const { items, isOpen, closeCart, updateQuantity, removeItem, removeItems, getSubtotal } = useCartStore();
  
  // Local state for tracking selected items for bulk delete
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      closeCart();
    }
  };

  const toggleSelectAll = () => {
    if (selectedIds.size === items.length) {
      setSelectedIds(new Set()); // Deselect all
    } else {
      setSelectedIds(new Set(items.map(item => item.product.id))); // Select all
    }
  };

  const toggleSelect = (id: string) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
  };

  const handleDeleteSelected = () => {
    if (selectedIds.size === 0) return;
    
    removeItems(Array.from(selectedIds));
    toast.success(`${selectedIds.size} ${dict.itemsRemoved || 'item(s) removed'}`, {
      iconTheme: { primary: '#EF4444', secondary: '#fff' }
    });
    setSelectedIds(new Set());
  };

  const handleDeleteSingle = (id: string, name: string) => {
    removeItem(id);
    toast.success(`${name} ${dict.removed || 'removed'}`, {
      iconTheme: { primary: '#EF4444', secondary: '#fff' }
    });
    
    // Also remove from selected set if it was selected
    if (selectedIds.has(id)) {
      const newSelected = new Set(selectedIds);
      newSelected.delete(id);
      setSelectedIds(newSelected);
    }
  };

  const subtotal = getSubtotal();
  const allSelected = items.length > 0 && selectedIds.size === items.length;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleBackdropClick}
            className="fixed inset-0 z-[60] bg-charcoal-900/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 z-[70] w-full max-w-md bg-white shadow-2xl dark:bg-charcoal-900 border-l border-charcoal-200 dark:border-charcoal-800 flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-charcoal-100 dark:border-charcoal-800 bg-white dark:bg-charcoal-900 z-10">
              <h2 className="text-xl font-bold flex items-center gap-2 text-charcoal-900 dark:text-white">
                <ShoppingCart className="h-5 w-5" />
                {dict.title || "Your Cart"}
                <span className="text-sm font-medium bg-construction-500 text-charcoal-950 px-2 py-0.5 rounded-full">
                  {items.length}
                </span>
              </h2>
              <button
                onClick={closeCart}
                className="p-2 text-charcoal-500 hover:text-charcoal-900 dark:hover:text-white transition-all hover:scale-110 active:scale-90 rounded-full hover:bg-charcoal-100 dark:hover:bg-charcoal-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Bulk Actions Bar */}
            {items.length > 0 && (
              <div className="px-6 py-3 border-b border-charcoal-100 dark:border-charcoal-800 flex items-center justify-between bg-charcoal-50 dark:bg-charcoal-950/50">
                <button 
                  onClick={toggleSelectAll}
                  className="flex items-center gap-2 text-sm font-medium text-charcoal-700 dark:text-charcoal-300 hover:text-construction-600 dark:hover:text-construction-400 transition-colors"
                >
                  {allSelected ? <CheckSquare className="h-4 w-4 text-construction-500" /> : <Square className="h-4 w-4" />}
                  {dict.selectAll || "Select All"}
                </button>
                
                {selectedIds.size > 0 && (
                  <button 
                    onClick={handleDeleteSelected}
                    className="flex items-center gap-1.5 text-sm font-bold text-red-600 hover:text-red-700 transition-colors bg-red-50 dark:bg-red-900/20 px-3 py-1.5 rounded-md"
                  >
                    <Trash2 className="h-4 w-4" />
                    {dict.delete || "Delete"} ({selectedIds.size})
                  </button>
                )}
              </div>
            )}

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="h-20 w-20 bg-charcoal-50 dark:bg-charcoal-800 rounded-full flex items-center justify-center">
                    <ShoppingCart className="h-10 w-10 text-charcoal-300" />
                  </div>
                  <h3 className="text-lg font-medium text-charcoal-900 dark:text-white">{dict.emptyTitle || "Cart is empty"}</h3>
                  <p className="text-sm text-charcoal-500">{dict.emptyDesc || "Looks like you haven't added anything yet."}</p>
                  <button
                    onClick={closeCart}
                    className="mt-4 px-6 py-2 text-sm font-semibold text-charcoal-900 bg-construction-500 rounded-md transition-all hover:bg-construction-400 hover:scale-105 active:scale-95"
                  >
                    {dict.browse || "Browse Products"}
                  </button>
                </div>
              ) : (
                <ul className="space-y-6">
                  {items.map((item) => {
                    let rawUrl = item.product.image_url;
                    if (rawUrl && rawUrl.includes('sampel-produk.jpg')) {
                      rawUrl = 'https://pjsuotdulrodtiddbawr.supabase.co/storage/v1/object/public/products/sampel-produk.jpg';
                    }
                    const imageUrl = (!rawUrl.startsWith('http') && !rawUrl.startsWith('/')) ? `/${rawUrl}` : rawUrl;
                    const isSelected = selectedIds.has(item.product.id);

                    return (
                      <li key={item.product.id} className={`flex gap-3 p-3 -mx-3 rounded-xl transition-colors ${isSelected ? 'bg-construction-50 dark:bg-construction-900/10' : 'hover:bg-charcoal-50 dark:hover:bg-charcoal-800/50'}`}>
                        
                        <div className="flex items-center pt-8">
                          <button onClick={() => toggleSelect(item.product.id)} className="p-1">
                            {isSelected ? 
                              <CheckSquare className="h-5 w-5 text-construction-500" /> : 
                              <Square className="h-5 w-5 text-charcoal-300 dark:text-charcoal-600" />
                            }
                          </button>
                        </div>

                        <div className="relative h-20 w-20 rounded-lg overflow-hidden bg-white dark:bg-charcoal-800 flex-shrink-0 border border-charcoal-100 dark:border-charcoal-700">
                          <Image
                            src={imageUrl}
                            alt={item.product.name}
                            fill
                            unoptimized
                            sizes="80px"
                            className="object-cover"
                          />
                        </div>
                        
                        <div className="flex flex-1 flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-start gap-2">
                              <h4 className="text-sm font-bold text-charcoal-900 dark:text-white line-clamp-2 leading-tight">
                                {item.product.name}
                              </h4>
                              <button
                                onClick={() => handleDeleteSingle(item.product.id, item.product.name)}
                                className="text-charcoal-400 hover:text-red-500 transition-all hover:scale-110 active:scale-90 p-1 bg-white dark:bg-charcoal-800 rounded-md shadow-sm border border-charcoal-100 dark:border-charcoal-700"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <p className="text-xs text-charcoal-500 font-medium mt-1">
                              Rp {item.product.price_per_day.toLocaleString('id-ID')}
                            </p>
                          </div>
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center border border-charcoal-200 dark:border-charcoal-700 rounded-md bg-white dark:bg-charcoal-900">
                              <button
                                onClick={() => updateQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                                className="p-1.5 text-charcoal-600 hover:bg-charcoal-100 dark:text-charcoal-300 dark:hover:bg-charcoal-800 transition-colors"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-8 text-center text-sm font-bold">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                className="p-1.5 text-charcoal-600 hover:bg-charcoal-100 dark:text-charcoal-300 dark:hover:bg-charcoal-800 transition-colors"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <p className="text-sm font-black text-charcoal-900 dark:text-white">
                              Rp {(item.product.price_per_day * item.quantity).toLocaleString('id-ID')}
                            </p>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-charcoal-200 dark:border-charcoal-800 p-6 bg-charcoal-50 dark:bg-charcoal-950">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-base font-bold text-charcoal-600 dark:text-charcoal-300">
                    {dict.subtotal || "Total Estimated"}
                  </span>
                  <span className="text-2xl font-black text-charcoal-900 dark:text-white">
                    Rp {subtotal.toLocaleString('id-ID')}
                  </span>
                </div>
                <Link
                  href={`/${lang}/checkout`}
                  onClick={closeCart}
                  className="w-full flex items-center justify-center rounded-xl bg-construction-500 py-4 text-base font-black uppercase tracking-wide text-charcoal-950 transition-all hover:bg-construction-400 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-construction-500 focus:ring-offset-2 shadow-lg shadow-construction-500/20"
                >
                  {dict.checkout || "Proceed to Checkout"}
                </Link>
                <p className="text-xs text-center font-medium text-charcoal-500 mt-4">
                  {dict.note || "Taxes and shipping calculated at checkout"}
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

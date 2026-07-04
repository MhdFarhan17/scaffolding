'use client';

import { useState, useEffect } from 'react';
import { useCartStore } from '@/store/useCartStore';
import { useSettingsStore } from '@/store/useSettingsStore';
import { OrderDetails, OrderSummary } from '@/types';
import { sendOrderNotification } from '@/app/actions';
import { Loader2, User, Building2, Phone, Calendar, Clock, MapPin, FileText, CheckCircle2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function CheckoutForm({ dict, lang }: { dict: any, lang: string }) {
  const { items, getSubtotal, clearCart } = useCartStore();
  const { settings, fetchSettings } = useSettingsStore();
  const router = useRouter();
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isAgreed, setIsAgreed] = useState(false);
  
  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  const [formData, setFormData] = useState<OrderDetails>({
    name: '',
    companyName: '',
    phone: '',
    startDate: new Date().toISOString().split('T')[0], // Default to today
    rentalDurationDays: 1,
    address: '',
    notes: '',
  });

  const dailySubtotal = getSubtotal();
  const totalPrice = dailySubtotal * formData.rentalDurationDays;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'rentalDurationDays' ? parseInt(value) || 1 : value
    }));
  };

  const generateWhatsAppLink = (order: OrderSummary, orderNumber: string) => {
    const WHATSAPP_NUMBER = settings?.whatsapp_number || '6281211900924';
    
    let text = `*New Rental Order - ${settings?.company_name || 'ScaffoldPro'}*%0A`;
    text += `*Order ID:* ${orderNumber}%0A%0A`;
    text += `*Nama:* ${order.customer.name}%0A`;
    if (order.customer.companyName) {
      text += `*Perusahaan:* ${order.customer.companyName}%0A`;
    }
    text += `*Telepon:* ${order.customer.phone}%0A`;
    text += `*Tanggal Mulai:* ${order.customer.startDate}%0A`;
    text += `*Durasi:* ${order.customer.rentalDurationDays} hari%0A`;
    text += `*Alamat:* ${order.customer.address}%0A%0A`;
    
    text += `*Barang yang Disewa:*%0A`;
    order.items.forEach(item => {
      text += `- ${item.quantity}x ${item.product.name} (Rp ${item.product.price_per_day.toLocaleString('id-ID')}/hari)%0A`;
    });
    
    text += `%0A*Estimasi Total:* Rp ${order.totalPrice.toLocaleString('id-ID')}%0A`;
    
    if (order.customer.notes) {
      text += `%0A*Catatan:* ${order.customer.notes}`;
    }

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    setIsSubmitting(true);

    try {
      const orderNumber = `ORD-${Date.now().toString().slice(-6)}`;
      
      // 1. Insert into Supabase Orders table
      const { supabase } = await import('@/lib/supabase');
      const { data: orderData, error: orderError } = await supabase
        .from('orders')
        .insert({
          order_number: orderNumber,
          customer_name: formData.name,
          company_name: formData.companyName,
          phone: formData.phone,
          address: formData.address,
          start_date: formData.startDate,
          rental_duration_days: formData.rentalDurationDays,
          total_price: totalPrice,
          notes: formData.notes,
          status: 'Pending'
        })
        .select()
        .single();

      if (orderError) throw orderError;

      // 2. Insert into order_items
      const orderItemsToInsert = items.map(item => ({
        order_id: orderData.id,
        product_id: item.product.id,
        product_name: item.product.name,
        quantity: item.quantity,
        price_per_day: item.product.price_per_day
      }));

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItemsToInsert);

      if (itemsError) throw itemsError;

      const orderSummary: OrderSummary = {
        items,
        customer: formData,
        totalPrice,
        createdAt: new Date().toISOString(),
      };

      await sendOrderNotification(orderSummary);
      const waLink = generateWhatsAppLink(orderSummary, orderNumber);
      clearCart();
      window.open(waLink, '_blank');
      router.push(`/${lang}`);
      
    } catch (error) {
      console.error('Checkout error:', error);
      alert('An error occurred during checkout. Please try again or contact us directly on WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-16 px-4 bg-white dark:bg-charcoal-800 rounded-3xl border border-charcoal-200 dark:border-charcoal-700 shadow-sm max-w-2xl mx-auto">
        <div className="h-24 w-24 bg-charcoal-50 dark:bg-charcoal-900 rounded-full flex items-center justify-center mx-auto mb-6">
          <FileText className="h-10 w-10 text-charcoal-300 dark:text-charcoal-600" />
        </div>
        <h2 className="text-3xl font-black text-charcoal-900 dark:text-white mb-4 tracking-tight">{dict.emptyTitle}</h2>
        <p className="text-lg text-charcoal-500 dark:text-charcoal-400 mb-8 font-medium">{dict.emptyDesc}</p>
        <button onClick={() => router.push(`/${lang}/products`)} className="bg-construction-500 hover:bg-construction-400 px-8 py-4 rounded-xl font-bold text-charcoal-900 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-construction-500/25">
          {dict.return}
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
      {/* LEFT COLUMN: Order Form */}
      <div className="lg:col-span-7 space-y-8">
        <div className="bg-white dark:bg-charcoal-800 p-6 sm:p-8 rounded-3xl border border-charcoal-200 dark:border-charcoal-700 shadow-sm mb-8">
          <div className="flex items-center gap-4 mb-8 border-b border-charcoal-100 dark:border-charcoal-700 pb-6">
            <div className="bg-[#F59E0B] text-white w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">
              1
            </div>
            <h3 className="text-2xl font-black text-charcoal-900 dark:text-white tracking-tight">
              {dict.details}
            </h3>
          </div>
          
          <form id="checkout-form" onSubmit={handleSubmit} className="space-y-6">
            {/* Personal / Company Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="block text-sm font-bold text-charcoal-700 dark:text-charcoal-300">{dict.name}</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-charcoal-400">
                    <User className="h-5 w-5" />
                  </div>
                  <input
                    required
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-charcoal-50 dark:bg-charcoal-900/50 border border-charcoal-200 dark:border-charcoal-700 rounded-xl focus:ring-2 focus:ring-construction-500 focus:border-construction-500 transition-colors dark:text-white"
                    placeholder="John Doe"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="companyName" className="block text-sm font-bold text-charcoal-700 dark:text-charcoal-300">{dict.companyName || "Company Name (Optional)"}</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-charcoal-400">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <input
                    type="text"
                    id="companyName"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-charcoal-50 dark:bg-charcoal-900/50 border border-charcoal-200 dark:border-charcoal-700 rounded-xl focus:ring-2 focus:ring-construction-500 focus:border-construction-500 transition-colors dark:text-white"
                    placeholder="PT Maju Bersama"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="phone" className="block text-sm font-bold text-charcoal-700 dark:text-charcoal-300">{dict.phone}</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-charcoal-400">
                    <Phone className="h-5 w-5" />
                  </div>
                  <input
                    required
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-charcoal-50 dark:bg-charcoal-900/50 border border-charcoal-200 dark:border-charcoal-700 rounded-xl focus:ring-2 focus:ring-construction-500 focus:border-construction-500 transition-colors dark:text-white"
                    placeholder="0812xxxxxx"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="startDate" className="block text-sm font-bold text-charcoal-700 dark:text-charcoal-300">{dict.startDate || "Start Date"}</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-charcoal-400">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <input
                    required
                    type="date"
                    id="startDate"
                    name="startDate"
                    min={new Date().toISOString().split('T')[0]}
                    value={formData.startDate}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-charcoal-50 dark:bg-charcoal-900/50 border border-charcoal-200 dark:border-charcoal-700 rounded-xl focus:ring-2 focus:ring-construction-500 focus:border-construction-500 transition-colors dark:text-white"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="rentalDurationDays" className="block text-sm font-bold text-charcoal-700 dark:text-charcoal-300">{dict.durationLabel}</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-charcoal-400">
                  <Clock className="h-5 w-5" />
                </div>
                <input
                  required
                  type="number"
                  min="1"
                  id="rentalDurationDays"
                  name="rentalDurationDays"
                  value={formData.rentalDurationDays}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 bg-charcoal-50 dark:bg-charcoal-900/50 border border-charcoal-200 dark:border-charcoal-700 rounded-xl focus:ring-2 focus:ring-construction-500 focus:border-construction-500 transition-colors dark:text-white text-lg font-bold"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="address" className="block text-sm font-bold text-charcoal-700 dark:text-charcoal-300">{dict.address}</label>
              <div className="relative">
                <div className="absolute top-3 left-3 flex items-start pointer-events-none text-charcoal-400">
                  <MapPin className="h-5 w-5" />
                </div>
                <textarea
                  required
                  id="address"
                  name="address"
                  rows={3}
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 bg-charcoal-50 dark:bg-charcoal-900/50 border border-charcoal-200 dark:border-charcoal-700 rounded-xl focus:ring-2 focus:ring-construction-500 focus:border-construction-500 transition-colors dark:text-white"
                  placeholder="Detail lokasi proyek..."
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="notes" className="block text-sm font-bold text-charcoal-700 dark:text-charcoal-300">{dict.notes}</label>
              <div className="relative">
                <div className="absolute top-3 left-3 flex items-start pointer-events-none text-charcoal-400">
                  <FileText className="h-5 w-5" />
                </div>
                <textarea
                  id="notes"
                  name="notes"
                  rows={2}
                  value={formData.notes}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 bg-charcoal-50 dark:bg-charcoal-900/50 border border-charcoal-200 dark:border-charcoal-700 rounded-xl focus:ring-2 focus:ring-construction-500 focus:border-construction-500 transition-colors dark:text-white"
                  placeholder={dict.notesPlaceholder}
                />
              </div>
            </div>
          </form>
        </div>

        {/* Mobilization Confirmation */}
        <div className="bg-white dark:bg-charcoal-800 p-6 sm:p-8 rounded-3xl border border-charcoal-200 dark:border-charcoal-700 shadow-sm">
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-[#F59E0B] text-white w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">
              2
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-charcoal-900 dark:text-white tracking-tight">
              {dict.mobilizationTitle || "Konfirmasi Mobilisasi"}
            </h3>
          </div>

          <div className="bg-[#FEFCE8] dark:bg-[#FEFCE8]/5 border border-[#FDE047] dark:border-[#FDE047]/30 rounded-xl p-5 sm:p-6 transition-all">
            <label className="flex items-start gap-4 cursor-pointer group">
              <div className="relative flex items-start pt-0.5">
                <input
                  type="checkbox"
                  className="w-5 h-5 rounded border-charcoal-300 dark:border-charcoal-600 text-[#F59E0B] focus:ring-[#F59E0B] bg-white dark:bg-charcoal-800 cursor-pointer transition-all"
                  checked={isAgreed}
                  onChange={(e) => setIsAgreed(e.target.checked)}
                />
              </div>
              <p className="text-sm sm:text-base text-charcoal-700 dark:text-charcoal-300 leading-relaxed font-medium">
                {dict.mobilizationDesc || "Saya menyetujui bahwa Biaya Mobilisasi (Antar-Jemput) belum termasuk dalam estimasi ini. Biaya akan dihitung manual oleh admin berdasarkan jarak ke lokasi proyek, dan saya bersedia menyediakan jaminan (KTP/Deposit) saat barang tiba."}
              </p>
            </label>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Order Summary (Sticky) */}
      <div className="lg:col-span-5 relative">
        <div className="sticky top-24 bg-white dark:bg-charcoal-800 p-6 sm:p-8 rounded-3xl shadow-xl border border-charcoal-200 dark:border-charcoal-700 text-charcoal-900 dark:text-white">
          <h3 className="text-xl font-black mb-6 border-b border-charcoal-100 dark:border-charcoal-700 pb-4 flex items-center justify-between">
            {dict.summary}
            <span className="bg-construction-500 text-charcoal-950 text-xs py-1 px-2.5 rounded-full">
              {items.length} Items
            </span>
          </h3>
          
          <div className="space-y-4 mb-6 max-h-[30vh] overflow-y-auto pr-2 custom-scrollbar">
            {items.map(item => {
              let rawUrl = item.product.image_url;
              if (rawUrl && rawUrl.includes('sampel-produk.jpg')) {
                rawUrl = 'https://pjsuotdulrodtiddbawr.supabase.co/storage/v1/object/public/products/sampel-produk.jpg';
              }
              const imageUrl = (!rawUrl.startsWith('http') && !rawUrl.startsWith('/')) ? `/${rawUrl}` : rawUrl;

              return (
                <div key={item.product.id} className="flex gap-4 p-3 bg-charcoal-50 dark:bg-charcoal-900/50 rounded-xl border border-charcoal-100 dark:border-charcoal-700">
                  <div className="relative h-16 w-16 bg-white dark:bg-charcoal-800 rounded-lg overflow-hidden flex-shrink-0 border border-charcoal-200 dark:border-charcoal-600">
                    <Image src={imageUrl} alt={item.product.name} fill unoptimized sizes="64px" className="object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <h4 className="text-sm font-bold line-clamp-1">{item.product.name}</h4>
                    <div className="flex justify-between items-center mt-1">
                      <span className="text-xs text-charcoal-500 dark:text-charcoal-400 font-medium">{item.quantity} x Rp {item.product.price_per_day.toLocaleString('id-ID')}</span>
                      <span className="text-sm font-black text-construction-600 dark:text-construction-400">Rp {(item.quantity * item.product.price_per_day).toLocaleString('id-ID')}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          
          <div className="border-t border-charcoal-100 dark:border-charcoal-700 pt-6 space-y-3">
            <div className="flex justify-between text-sm text-charcoal-600 dark:text-charcoal-300 font-medium">
              <span>{dict.duration}</span>
              <span className="text-charcoal-900 dark:text-white bg-charcoal-100 dark:bg-charcoal-900 px-2 py-0.5 rounded-md border border-charcoal-200 dark:border-charcoal-800">{formData.rentalDurationDays} {dict.days}</span>
            </div>
            <div className="flex justify-between text-sm text-charcoal-600 dark:text-charcoal-300 font-medium">
              <span>Daily Subtotal</span>
              <span className="text-charcoal-900 dark:text-white font-bold">Rp {dailySubtotal.toLocaleString('id-ID')}</span>
            </div>
            
            <div className="flex justify-between items-end mt-4 pt-6 border-t border-charcoal-100 dark:border-charcoal-700/50">
              <div>
                <span className="block text-lg font-bold text-charcoal-900 dark:text-white">{dict.estimated}</span>
                <span className="text-xs text-charcoal-500 dark:text-charcoal-400 mt-1 block">Excl. delivery fees</span>
              </div>
              <span className="text-3xl font-black text-construction-600 dark:text-construction-500 tracking-tight">
                Rp {totalPrice.toLocaleString('id-ID')}
              </span>
            </div>
          </div>

          <button
            form="checkout-form"
            type="submit"
            disabled={isSubmitting || items.length === 0 || !isAgreed}
            className="w-full mt-8 flex items-center justify-center gap-2 rounded-xl bg-construction-500 py-4 text-base font-black uppercase tracking-wider text-charcoal-950 transition-all hover:bg-construction-400 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-construction-500 focus:ring-offset-2 focus:ring-offset-charcoal-900 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:bg-charcoal-200 dark:disabled:bg-charcoal-700 disabled:text-charcoal-400 dark:disabled:text-charcoal-500 shadow-xl shadow-construction-500/20 disabled:shadow-none"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" /> {dict.processing}
              </>
            ) : (
              dict.confirm
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

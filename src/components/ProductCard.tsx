'use client';

import { Product } from '@/types';
import { useCartStore } from '@/store/useCartStore';
import { ShoppingCart, Info, Check } from 'lucide-react';
import Image from 'next/image';
import toast from 'react-hot-toast';

interface ProductCardProps {
  product: Product;
  dict: any;
}

export default function ProductCard({ product, dict }: ProductCardProps) {
  const { addItem } = useCartStore();

  const handleAddToCart = () => {
    addItem(product);
    toast.success(`${product.name} ${dict.addedToCart || 'added to cart!'}`, {
      style: {
        background: '#1F2937',
        color: '#fff',
        borderRadius: '10px',
      },
      iconTheme: {
        primary: '#FBBF24',
        secondary: '#1F2937',
      },
    });
  };

  // Map local placeholders to Supabase Storage URLs
  let rawUrl = product.image_url;
  if (rawUrl && rawUrl.includes('sampel-produk.jpg')) {
    rawUrl = 'https://pjsuotdulrodtiddbawr.supabase.co/storage/v1/object/public/products/sampel-produk.jpg';
  }

  // If it's a local path missing a leading slash, add it
  const imageUrl = (!rawUrl.startsWith('http') && !rawUrl.startsWith('/')) ? `/${rawUrl}` : rawUrl;

  return (
    <div className="group flex flex-col justify-between overflow-hidden rounded-xl bg-white shadow-sm border border-charcoal-100 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 dark:bg-charcoal-800/80 dark:border-charcoal-700/50 h-full w-full">
      <div className="relative aspect-square w-full overflow-hidden bg-charcoal-50 dark:bg-charcoal-900/50 flex-shrink-0">
        <Image
          src={imageUrl}
          alt={product.name}
          fill
          unoptimized
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {!product.available && (
          <div className="absolute inset-0 bg-white/60 dark:bg-charcoal-950/60 backdrop-blur-[2px] flex items-center justify-center">
            <span className="rounded-full bg-red-100 px-4 py-1.5 text-sm font-bold text-red-700 shadow-sm dark:bg-red-900/80 dark:text-red-200">
              {dict.outOfStock}
            </span>
          </div>
        )}
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
           <button className="bg-white/90 dark:bg-charcoal-900/90 text-charcoal-700 dark:text-charcoal-200 p-2.5 rounded-full shadow-lg hover:bg-construction-500 hover:text-charcoal-900 transition-all hover:scale-110">
              <Info className="h-4 w-4" />
           </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-start justify-between mb-2 gap-2">
            <h3 className="text-lg font-bold text-charcoal-900 dark:text-white line-clamp-2 group-hover:text-construction-500 transition-colors">
              {product.name}
            </h3>
          </div>
          <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-charcoal-500 dark:text-charcoal-400 px-2 py-1 bg-charcoal-100 dark:bg-charcoal-900 rounded-md mb-2">
            {dict.filters ? dict.filters[product.category] || product.category : product.category}
          </span>
          <p className="text-sm text-charcoal-500 dark:text-charcoal-400 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        <div className="mt-6 flex items-end justify-between border-t border-charcoal-100 pt-4 dark:border-charcoal-700/50">
          <div>
            <p className="text-lg sm:text-xl font-black text-charcoal-900 dark:text-white tracking-tight">
              Rp {product.price_per_day.toLocaleString('id-ID')}
            </p>
            <p className="text-xs font-semibold text-charcoal-400 dark:text-charcoal-500 uppercase tracking-widest mt-0.5">
              / {dict.day}
            </p>
          </div>
          <button
            onClick={handleAddToCart}
            disabled={!product.available}
            className="group/btn flex items-center justify-center rounded-xl bg-charcoal-900 p-3.5 text-white transition-all duration-300 hover:bg-construction-500 hover:text-charcoal-950 hover:scale-110 active:scale-95 focus:outline-none focus:ring-2 focus:ring-construction-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 dark:bg-white dark:text-charcoal-950 dark:hover:bg-construction-400 shadow-md hover:shadow-construction-500/30"
            aria-label="Add to cart"
          >
            <ShoppingCart className="h-5 w-5 transition-transform group-hover/btn:-rotate-12" />
          </button>
        </div>
      </div>
    </div>
  );
}

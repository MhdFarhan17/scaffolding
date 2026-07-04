'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Product } from '@/types';
import ProductCard from './ProductCard';
import { Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const supabaseImageUrl = 'https://pjsuotdulrodtiddbawr.supabase.co/storage/v1/object/public/products/sampel-produk.jpg';

const mockProducts: Product[] = [
  // Frames
  {
    id: '1',
    name: 'Heavy Duty Main Frame 1.7m',
    description: 'Standard 1.7m steel main frame scaffolding for heavy construction work. High durability.',
    price_per_day: 150000,
    image_url: supabaseImageUrl,
    category: 'Frames',
    available: true,
    stock: 500,
  },
  {
    id: '2',
    name: 'Medium Frame 1.2m',
    description: '1.2m steel frame ideal for interior works and lower ceiling projects.',
    price_per_day: 120000,
    image_url: supabaseImageUrl,
    category: 'Frames',
    available: true,
    stock: 300,
  },
  {
    id: '3',
    name: 'Ladder Frame 0.9m',
    description: 'Compact ladder frame for easy access and tight spaces.',
    price_per_day: 100000,
    image_url: supabaseImageUrl,
    category: 'Frames',
    available: true,
    stock: 150,
  },
  
  // Deck
  {
    id: '4',
    name: 'Galvanized Steel Plank',
    description: 'Strong, non-slip galvanized steel deck plank with safety hooks. Length: 2m.',
    price_per_day: 85000,
    image_url: supabaseImageUrl,
    category: 'Deck',
    available: true,
    stock: 400,
  },
  {
    id: '5',
    name: 'Aluminum Scaffolding Deck',
    description: 'Lightweight aluminum deck for easy handling and rapid deployment.',
    price_per_day: 90000,
    image_url: supabaseImageUrl,
    category: 'Deck',
    available: true,
    stock: 200,
  },
  {
    id: '6',
    name: 'Catwalk / Walk Board',
    description: 'Standard walk board for connecting frames and providing safe passage.',
    price_per_day: 70000,
    image_url: supabaseImageUrl,
    category: 'Deck',
    available: true,
    stock: 250,
  },

  // Support
  {
    id: '7',
    name: 'Cross Brace 2.2m',
    description: 'Galvanized steel cross brace for securing frame scaffolds rigidly.',
    price_per_day: 30000,
    image_url: supabaseImageUrl,
    category: 'Support',
    available: true,
    stock: 800,
  },
  {
    id: '8',
    name: 'Cross Brace 1.9m',
    description: 'Shorter cross brace for standard interval spacing.',
    price_per_day: 28000,
    image_url: supabaseImageUrl,
    category: 'Support',
    available: true,
    stock: 600,
  },
  {
    id: '9',
    name: 'Arm Lock / Joint Pin',
    description: 'Essential joint pin for stacking frames securely vertically.',
    price_per_day: 10000,
    image_url: supabaseImageUrl,
    category: 'Support',
    available: true,
    stock: 1000,
  },
  {
    id: '10',
    name: 'Horizontal Brace',
    description: 'Horizontal stabilization brace for extreme height builds.',
    price_per_day: 35000,
    image_url: supabaseImageUrl,
    category: 'Support',
    available: true,
    stock: 300,
  },

  // Accessories
  {
    id: '11',
    name: 'Adjustable Base Jack 60cm',
    description: 'Heavy duty leveling base jack to accommodate uneven ground.',
    price_per_day: 25000,
    image_url: supabaseImageUrl,
    category: 'Accessories',
    available: true,
    stock: 400,
  },
  {
    id: '12',
    name: 'U-Head Jack 60cm',
    description: 'Adjustable U-head jack for supporting timber or steel beams.',
    price_per_day: 28000,
    image_url: supabaseImageUrl,
    category: 'Accessories',
    available: true,
    stock: 350,
  },
  {
    id: '13',
    name: 'Caster Wheel 6-inch',
    description: 'Heavy-duty caster wheel with brake for mobile scaffolding towers.',
    price_per_day: 50000,
    image_url: supabaseImageUrl,
    category: 'Accessories',
    available: true,
    stock: 120,
  },
  {
    id: '14',
    name: 'Swivel Clamp / Coupler',
    description: 'Forged steel swivel clamp for connecting pipes at any angle.',
    price_per_day: 15000,
    image_url: supabaseImageUrl,
    category: 'Accessories',
    available: true,
    stock: 1500,
  },
  {
    id: '15',
    name: 'Fixed / Right Angle Clamp',
    description: 'Heavy duty 90-degree fixed clamp for rigid pipe joints.',
    price_per_day: 12000,
    image_url: supabaseImageUrl,
    category: 'Accessories',
    available: true,
    stock: 2000,
  },
  {
    id: '16',
    name: 'Safety Net (Per Roll)',
    description: 'Green construction safety netting for debris protection.',
    price_per_day: 150000,
    image_url: supabaseImageUrl,
    category: 'Accessories',
    available: false,
    stock: 0,
  }
];

interface ProductGridProps {
  dict: any;
  limit?: number;
  hideFilters?: boolean;
}

export default function ProductGrid({ dict, limit, hideFilters }: ProductGridProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Frames', 'Accessories', 'Support', 'Deck'];

  useEffect(() => {
    async function fetchProducts() {
      try {
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .order('name');
          
        if (error || !data || data.length === 0) {
          setProducts(mockProducts);
        } else {
          setProducts(data as Product[]);
        }
      } catch (err) {
        setProducts(mockProducts);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();

    const channel = supabase
      .channel('schema-db-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'products' },
        (payload) => {
          fetchProducts();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);
    
  const displayedProducts = limit ? filteredProducts.slice(0, limit) : filteredProducts;

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 bg-charcoal-50 dark:bg-charcoal-900/50">
        <Loader2 className="h-12 w-12 animate-spin text-construction-500 mb-4" />
      </div>
    );
  }

  return (
    <section id="catalog" className="py-20 lg:py-32 bg-charcoal-50 dark:bg-charcoal-900 transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-charcoal-900 dark:text-white mb-6 tracking-tight">
            {dict.title || "Featured Equipment"}
          </h2>
          <div className="w-24 h-1.5 bg-construction-500 mx-auto rounded-full mb-6"></div>
          <p className="text-lg md:text-xl text-charcoal-600 dark:text-charcoal-300 max-w-2xl mx-auto font-medium">
            {dict.subtitle || "Premium scaffolding solutions designed for modern construction professionals."}
          </p>
        </div>

        {/* Filter Bar */}
        {!hideFilters && (
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all shadow-sm ${
                  activeCategory === cat
                    ? 'bg-construction-500 text-charcoal-950 scale-105 shadow-construction-500/30'
                    : 'bg-white dark:bg-charcoal-800 text-charcoal-600 dark:text-charcoal-300 hover:bg-charcoal-100 dark:hover:bg-charcoal-700 hover:scale-105'
                }`}
              >
                {dict.filters ? dict.filters[cat] : cat}
              </button>
            ))}
          </div>
        )}

        {displayedProducts.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="text-center py-16 bg-white dark:bg-charcoal-800 rounded-3xl border border-charcoal-200 dark:border-charcoal-700 shadow-sm"
          >
            <p className="text-charcoal-500 dark:text-charcoal-400 font-semibold">{dict.empty || "No products found."}</p>
          </motion.div>
        ) : (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <AnimatePresence mode="popLayout">
              {displayedProducts.map((product) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={product.id}
                  className="h-full flex"
                >
                  <div className="w-full h-full">
                    <ProductCard product={product} dict={dict} />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
        
        {limit && (
          <div className="mt-16 text-center">
            <a href="/products" className="inline-flex items-center justify-center gap-2 px-10 py-4 bg-charcoal-900 dark:bg-white text-white dark:text-charcoal-950 font-black rounded-full hover:bg-charcoal-800 dark:hover:bg-charcoal-100 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-charcoal-900/20 dark:shadow-white/10 uppercase tracking-wide">
              Explore Full Catalog
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

'use client';

import { motion } from 'framer-motion';
import { ArrowRight, HardHat, ShieldCheck, Clock } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function Hero({ dict, lang }: { dict: any, lang: string }) {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-charcoal-950 text-white">
      {/* Background Image with Parallax effect */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="https://pjsuotdulrodtiddbawr.supabase.co/storage/v1/object/public/products/hero-bg.jpg"
          alt="Scaffolding construction background"
          fill
          priority
          unoptimized
          className="object-cover object-center opacity-60 scale-105"
        />
        {/* Modern Gradients for readability and professional look */}
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950/70 via-transparent to-charcoal-950/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950/80 via-charcoal-950/40 to-transparent" />
      </div>
      
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 flex flex-col lg:flex-row items-center justify-between gap-12">
        {/* Main Content */}
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="h-[2px] w-12 bg-construction-500 hidden sm:block"></div>
            <span className="inline-block py-1.5 px-4 rounded-md bg-charcoal-800/80 border border-charcoal-700/50 text-construction-500 text-xs sm:text-sm font-semibold tracking-widest uppercase backdrop-blur-sm">
              {dict.badge}
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-5xl sm:text-6xl lg:text-7xl/tight font-extrabold tracking-tight mb-6 drop-shadow-lg text-white"
          >
            {dict.title1} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-construction-400 to-construction-600">
              {dict.title2}
            </span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg sm:text-xl text-charcoal-200 mb-10 max-w-2xl leading-relaxed drop-shadow-md"
          >
            {dict.subtitle}
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              href={`/${lang}/products`}
              className="group inline-flex items-center justify-center gap-3 rounded-lg bg-construction-500 px-8 py-4 text-base font-bold text-charcoal-950 transition-all hover:bg-construction-400 hover:scale-105 hover:shadow-[0_0_20px_rgba(251,191,36,0.3)] focus:outline-none focus:ring-2 focus:ring-construction-500 focus:ring-offset-2 focus:ring-offset-charcoal-900"
            >
              {dict.cta}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>

        {/* Feature Cards / Glassmorphism UI */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="hidden lg:flex flex-col gap-5 w-full max-w-sm"
        >
          <div className="bg-charcoal-900/40 backdrop-blur-md border border-white/10 rounded-2xl p-6 flex items-start gap-4 transform transition-all hover:-translate-y-1 hover:bg-charcoal-900/60 hover:border-construction-500/50">
            <ShieldCheck className="h-10 w-10 text-construction-500 shrink-0" />
            <div>
              <h3 className="font-bold text-white text-lg">{dict.f1Title}</h3>
              <p className="text-charcoal-300 text-sm mt-1 leading-snug">{dict.f1Desc}</p>
            </div>
          </div>
          <div className="bg-charcoal-900/40 backdrop-blur-md border border-white/10 rounded-2xl p-6 flex items-start gap-4 transform transition-all hover:-translate-y-1 hover:bg-charcoal-900/60 hover:border-construction-500/50">
            <Clock className="h-10 w-10 text-construction-500 shrink-0" />
            <div>
              <h3 className="font-bold text-white text-lg">{dict.f2Title}</h3>
              <p className="text-charcoal-300 text-sm mt-1 leading-snug">{dict.f2Desc}</p>
            </div>
          </div>
          <div className="bg-charcoal-900/40 backdrop-blur-md border border-white/10 rounded-2xl p-6 flex items-start gap-4 transform transition-all hover:-translate-y-1 hover:bg-charcoal-900/60 hover:border-construction-500/50">
            <HardHat className="h-10 w-10 text-construction-500 shrink-0" />
            <div>
              <h3 className="font-bold text-white text-lg">{dict.f3Title}</h3>
              <p className="text-charcoal-300 text-sm mt-1 leading-snug">{dict.f3Desc}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

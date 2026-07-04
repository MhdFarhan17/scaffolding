'use client';

import Link from 'next/link';
import { ShoppingCart, HardHat, Moon, Sun, Globe, ChevronDown, Menu, X } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { useTheme } from 'next-themes';
import { useState, useEffect, useRef } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';

export default function Navbar({ dict, lang }: { dict: any, lang: string }) {
  const { items, toggleCart } = useCartStore();
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();
  const router = useRouter();
  const pathname = usePathname();
  
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const langMenuRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  
  // Dynamic styling based on scroll
  const navWidth = useTransform(scrollY, [0, 100], ['100%', '95%']);
  const navY = useTransform(scrollY, [0, 100], [0, 16]);
  const navRadius = useTransform(scrollY, [0, 100], ['0px', '9999px']);
  
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    
    const handleClickOutside = (event: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  const switchLanguage = (newLang: string) => {
    if (newLang !== lang) {
      const newPath = pathname.replace(`/${lang}`, `/${newLang}`);
      router.push(newPath);
    }
    setLangMenuOpen(false);
  };

  const navLinks = [
    { href: `/${lang}`, label: dict.home },
    { href: `/${lang}/products`, label: dict.products },
    { href: `/${lang}/projects`, label: dict.projects },
    { href: `/${lang}/services`, label: dict.service },
    { href: `/${lang}/about`, label: dict.about },
  ];

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 flex justify-center items-start transition-all duration-300">
        <motion.nav 
          style={{ 
            width: navWidth, 
            y: navY, 
            borderRadius: navRadius 
          }}
          className={`flex h-16 items-center justify-between px-4 sm:px-8 border border-transparent transition-all duration-500
            ${isScrolled 
              ? 'bg-white/80 dark:bg-charcoal-900/80 backdrop-blur-xl border-charcoal-200/50 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.12)]' 
              : 'bg-white dark:bg-charcoal-950 border-b border-charcoal-100 dark:border-white/5'}
          `}
        >
          {/* Logo */}
          <Link href={`/${lang}`} className="flex items-center gap-2 group flex-shrink-0">
            <div className="bg-construction-500 text-charcoal-950 p-1.5 rounded-lg group-hover:rotate-12 transition-transform duration-300">
              <HardHat className="h-5 w-5" />
            </div>
            <span className="text-xl font-black tracking-tighter text-charcoal-900 dark:text-white">
              SCAFFOLD<span className="text-construction-500">PRO</span>
            </span>
          </Link>

          {/* Desktop Links - Center Aligned */}
          <div className="hidden lg:flex items-center justify-center gap-1 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link, idx) => {
              const isActive = pathname === link.href || pathname === `${link.href}/`;
              return (
                <Link 
                  key={idx}
                  href={link.href} 
                  className={`relative px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300
                    ${isActive 
                      ? 'text-white' 
                      : 'text-charcoal-600 dark:text-charcoal-300 hover:text-charcoal-900 dark:hover:text-white hover:bg-charcoal-50 dark:hover:bg-charcoal-800'
                  }`}
                >
                  {isActive && (
                    <motion.div 
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-charcoal-900 dark:bg-construction-500 rounded-full -z-10"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span className={`relative z-10 ${isActive ? 'dark:text-charcoal-950' : ''}`}>{link.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 flex-shrink-0">
            
            {/* Language Dropdown */}
            <div className="relative hidden sm:block" ref={langMenuRef}>
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-2 rounded-full hover:bg-charcoal-50 dark:hover:bg-charcoal-800 transition-colors text-charcoal-700 dark:text-charcoal-200 border border-transparent hover:border-charcoal-200 dark:hover:border-charcoal-700"
              >
                <Globe className="h-4 w-4" />
                <span>{lang}</span>
                <ChevronDown className={`h-3 w-3 transition-transform duration-300 ${langMenuOpen ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {langMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 15, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 15, scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    className="absolute right-0 mt-3 w-36 rounded-2xl shadow-2xl bg-white dark:bg-charcoal-900 border border-charcoal-100 dark:border-charcoal-800 overflow-hidden p-1"
                  >
                    <button
                      onClick={() => switchLanguage('id')}
                      className={`block w-full text-left px-4 py-2.5 text-sm font-medium rounded-xl transition-colors ${lang === 'id' ? 'bg-construction-500/10 text-construction-600 dark:text-construction-400' : 'text-charcoal-700 dark:text-charcoal-300 hover:bg-charcoal-50 dark:hover:bg-charcoal-800'}`}
                    >
                      Indonesia
                    </button>
                    <button
                      onClick={() => switchLanguage('en')}
                      className={`block w-full text-left px-4 py-2.5 text-sm font-medium rounded-xl transition-colors mt-1 ${lang === 'en' ? 'bg-construction-500/10 text-construction-600 dark:text-construction-400' : 'text-charcoal-700 dark:text-charcoal-300 hover:bg-charcoal-50 dark:hover:bg-charcoal-800'}`}
                    >
                      English
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="h-6 w-px bg-charcoal-200 dark:bg-charcoal-800 hidden sm:block mx-1"></div>

            {/* Theme Toggle */}
            {mounted && (
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="relative p-2.5 rounded-full hover:bg-charcoal-50 dark:hover:bg-charcoal-800 transition-colors text-charcoal-700 dark:text-charcoal-300"
                aria-label="Toggle Dark Mode"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={theme === 'dark' ? 'dark' : 'light'}
                    initial={{ scale: 0, opacity: 0, rotate: -180 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    exit={{ scale: 0, opacity: 0, rotate: 180 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    {theme === 'dark' ? <Moon className="h-4 w-4 text-construction-400" /> : <Sun className="h-4 w-4 text-charcoal-900" />}
                  </motion.div>
                </AnimatePresence>
              </button>
            )}

            {/* Cart Button */}
            <button
              onClick={toggleCart}
              className="relative p-2.5 rounded-full hover:bg-charcoal-50 dark:hover:bg-charcoal-800 transition-colors text-charcoal-700 dark:text-charcoal-300 group"
              aria-label="Toggle cart"
            >
              <ShoppingCart className="h-4 w-4 transition-transform group-hover:scale-110" />
              <AnimatePresence>
                {itemCount > 0 && (
                  <motion.span 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-construction-500 text-[10px] font-black text-charcoal-950 border-2 border-white dark:border-charcoal-900 shadow-sm"
                  >
                    {itemCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            
            {/* Mobile Menu Toggle */}
            <button 
              className="lg:hidden p-2.5 ml-1 text-charcoal-900 dark:text-white rounded-full hover:bg-charcoal-50 dark:hover:bg-charcoal-800 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </motion.nav>
      </div>

      {/* Spacer to prevent content from hiding behind fixed navbar */}
      <div className="h-16 w-full"></div>

      {/* Mobile Menu Full Screen Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-white dark:bg-charcoal-950 pt-24 px-6 lg:hidden"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link, idx) => {
                const isActive = pathname === link.href || pathname === `${link.href}/`;
                return (
                  <Link 
                    key={idx}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-2xl font-bold tracking-tight transition-colors ${
                      isActive
                        ? 'text-construction-500'
                        : 'text-charcoal-900 dark:text-white hover:text-construction-500'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              
              <div className="border-t border-charcoal-100 dark:border-charcoal-800 mt-8 pt-8">
                <span className="text-sm font-bold text-charcoal-400 uppercase tracking-wider mb-4 block">Language</span>
                <div className="flex gap-3">
                  <button 
                    onClick={() => { switchLanguage('id'); setMobileMenuOpen(false); }}
                    className={`flex-1 py-3 rounded-xl text-sm font-bold transition-colors ${lang === 'id' ? 'bg-construction-500 text-charcoal-950' : 'bg-charcoal-50 dark:bg-charcoal-900 text-charcoal-700 dark:text-charcoal-300'}`}
                  >
                    Indonesia
                  </button>
                  <button 
                    onClick={() => { switchLanguage('en'); setMobileMenuOpen(false); }}
                    className={`flex-1 py-3 rounded-xl text-sm font-bold transition-colors ${lang === 'en' ? 'bg-construction-500 text-charcoal-950' : 'bg-charcoal-50 dark:bg-charcoal-900 text-charcoal-700 dark:text-charcoal-300'}`}
                  >
                    English
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

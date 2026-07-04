import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getDictionary } from '@/lib/dictionary';
import { Locale } from '@/i18n.config';
import { MapPin, Phone, MessageCircle, Clock, Building2 } from 'lucide-react';
import Image from 'next/image';
import { supabase } from '@/lib/supabase';

export default async function AboutPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);
  const { data: settings } = await supabase.from('settings').select('*').single();

  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-charcoal-950">
      <Navbar dict={dict.navbar} lang={lang} />
      
      {/* Hero Section for About */}
      <div className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-charcoal-950">
        <div className="absolute inset-0 z-0 opacity-30">
           <Image
             src="https://pjsuotdulrodtiddbawr.supabase.co/storage/v1/object/public/products/hero-bg.jpg"
             alt="About ScaffoldPro"
             fill
             unoptimized
             className="object-cover object-center"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/80 to-transparent" />
        </div>
        
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 tracking-tight">
            {dict.about.title}
          </h1>
          <p className="text-xl md:text-2xl text-construction-500 font-bold max-w-3xl mx-auto">
            {dict.about.subtitle}
          </p>
        </div>
      </div>

      <main className="flex-1 py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          
          {/* Section 1: Company Profile (Text Left, Image Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-24">
            {/* Story Text */}
            <div className="prose prose-lg dark:prose-invert max-w-none text-charcoal-600 dark:text-charcoal-300 leading-relaxed">
              <h2 className="text-3xl lg:text-4xl font-black text-charcoal-900 dark:text-white mb-6">
                {lang === 'id' ? 'Mengenal ScaffoldPro' : 'Get to Know ScaffoldPro'}
              </h2>
              <div className="whitespace-pre-line text-lg text-justify space-y-4">
                {dict.about.content.split('\\n').map((paragraph: string, i: number) => (
                  <p key={i} className="mb-4">{paragraph}</p>
                ))}
              </div>
            </div>
            
            {/* Image */}
            <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden shadow-2xl shadow-charcoal-900/10 dark:shadow-white/5 group">
              <Image 
                src="https://pjsuotdulrodtiddbawr.supabase.co/storage/v1/object/public/products/needhelp.jpg" 
                alt="ScaffoldPro Team" 
                fill 
                unoptimized
                className="object-cover transition-transform duration-700 group-hover:scale-105" 
              />
              <div className="absolute inset-0 border-[6px] border-white/20 dark:border-charcoal-900/40 rounded-3xl pointer-events-none mix-blend-overlay"></div>
            </div>
          </div>

          {/* Section 2: Contact & Maps Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left: Maps (takes up 7 columns on desktop) */}
            <div className="lg:col-span-7 bg-white dark:bg-charcoal-900 rounded-3xl p-2 border border-charcoal-100 dark:border-charcoal-800 shadow-xl h-full flex flex-col">
              <div className="p-6 md:p-8 bg-charcoal-50 dark:bg-charcoal-800/50 rounded-t-2xl flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="bg-construction-500 text-charcoal-950 p-3 rounded-full shadow-md">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-charcoal-900 dark:text-white mb-1">
                      {lang === 'id' ? 'Lokasi Gudang' : 'Warehouse Location'}
                    </h3>
                    <p className="text-charcoal-600 dark:text-charcoal-300 font-medium text-sm sm:text-base">
                      {settings?.address || 'Jl. Juanda 1B No.43C, Samarinda'}
                    </p>
                  </div>
                </div>
                <a 
                  href={`https://maps.google.com/maps?q=${encodeURIComponent(settings?.address || 'Jl. Juanda 1B No.43C, Samarinda')}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-charcoal-900 dark:bg-white text-white dark:text-charcoal-950 font-bold rounded-full hover:bg-charcoal-800 dark:hover:bg-charcoal-100 transition-all hover:scale-105 active:scale-95 whitespace-nowrap text-sm"
                >
                  {lang === 'id' ? 'Buka Maps' : 'Open Maps'}
                </a>
              </div>
              <div className="relative w-full flex-1 min-h-[350px] rounded-b-2xl overflow-hidden bg-charcoal-100 dark:bg-charcoal-800">
                <iframe
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(settings?.address || 'Jl. Juanda 1B No.43C, Samarinda')}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Google Maps Location"
                  className="absolute inset-0 grayscale-[20%] dark:invert-[90%] dark:hue-rotate-180 transition-all duration-500"
                />
              </div>
            </div>

            {/* Right: Contact & Hours (takes up 5 columns on desktop) */}
            <div className="lg:col-span-5 space-y-8 flex flex-col h-full">
              
              {/* WhatsApp Card */}
              <div className="bg-gradient-to-br from-green-50 to-emerald-100 dark:from-green-950/40 dark:to-emerald-900/20 p-6 sm:p-8 rounded-3xl border border-green-200 dark:border-green-800/30 shadow-sm transition-transform hover:-translate-y-1 flex-1">
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-green-500 text-white p-3 rounded-full shadow-lg shadow-green-500/30 flex-shrink-0">
                    <MessageCircle className="h-6 w-6 sm:h-8 sm:w-8" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-charcoal-900 dark:text-white">
                      {lang === 'id' ? 'Hubungi Kami' : 'Contact Us'}
                    </h3>
                    <p className="text-green-700 dark:text-green-400 font-medium text-sm sm:text-base">Fast Response via WhatsApp</p>
                  </div>
                </div>
                
                <div className="bg-white/60 dark:bg-charcoal-950/40 rounded-2xl p-6 backdrop-blur-sm">
                  <p className="text-sm text-charcoal-500 dark:text-charcoal-400 font-semibold uppercase tracking-wider mb-2">
                    {lang === 'id' ? 'Admin Layanan' : 'Service Admin'}
                  </p>
                  <p className="text-xl sm:text-2xl font-black text-charcoal-900 dark:text-white mb-1">Farhan</p>
                  <p className="text-lg sm:text-xl font-bold text-green-600 dark:text-green-400 mb-6">+{settings?.whatsapp_number || '6281211900924'}</p>
                  
                  <a 
                    href={`https://wa.me/${settings?.whatsapp_number || '6281211900924'}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-4 bg-green-500 hover:bg-green-600 text-white rounded-xl font-bold transition-all hover:scale-[1.02] active:scale-95 shadow-md"
                  >
                    <MessageCircle className="h-5 w-5" />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>

              {/* Operational Hours */}
              <div className="bg-charcoal-900 dark:bg-charcoal-800 p-6 sm:p-8 rounded-3xl text-white shadow-sm flex-shrink-0">
                <div className="flex items-center gap-4 mb-4">
                  <Clock className="h-6 w-6 sm:h-8 sm:w-8 text-construction-500" />
                  <h3 className="text-lg sm:text-xl font-bold">
                    {lang === 'id' ? 'Jam Operasional' : 'Operating Hours'}
                  </h3>
                </div>
                <div className="space-y-2 text-charcoal-300 text-sm sm:text-base">
                  <div className="flex justify-between items-center py-2 border-b border-charcoal-700/50">
                    <span>{lang === 'id' ? 'Senin - Sabtu' : 'Monday - Saturday'}</span>
                    <span className="font-bold text-white">08:00 - 17:00</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span>{lang === 'id' ? 'Minggu' : 'Sunday'}</span>
                    <span className="font-bold text-red-400">{lang === 'id' ? 'Tutup' : 'Closed'}</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </main>
      
      <Footer dict={dict.footer} lang={lang} />
    </div>
  );
}

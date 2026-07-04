import { Locale } from '@/i18n.config';
import { getDictionary } from '@/lib/dictionary';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getLegalContent } from '@/data/legalContent';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Shield, FileText, Scale } from 'lucide-react';

export function generateStaticParams() {
  return [
    { slug: 'terms' },
    { slug: 'privacy' },
    { slug: 'rental' },
  ];
}

export default async function LegalPage({ params }: { params: Promise<{ lang: string, slug: string }> }) {
  const { lang, slug } = await params;
  const dict = await getDictionary(lang as Locale);
  
  const content = getLegalContent(slug, lang as Locale);

  if (!content) {
    notFound();
  }

  const navItems = [
    { id: 'terms', label: lang === 'id' ? 'Syarat & Ketentuan' : 'Terms of Service', icon: Scale },
    { id: 'privacy', label: lang === 'id' ? 'Kebijakan Privasi' : 'Privacy Policy', icon: Shield },
    { id: 'rental', label: lang === 'id' ? 'Perjanjian Sewa' : 'Rental Agreement', icon: FileText },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-charcoal-50 dark:bg-charcoal-950">
      <Navbar dict={dict.navbar} lang={lang} />
      
      {/* Header Banner */}
      <div className="bg-charcoal-900 dark:bg-charcoal-900 py-16 border-b border-charcoal-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-4">
            {lang === 'id' ? (
              <>Pusat Legalitas & <span className="text-construction-500">Kebijakan</span></>
            ) : (
              <>Legal & Policy <span className="text-construction-500">Center</span></>
            )}
          </h1>
          <p className="text-lg text-charcoal-300 max-w-2xl">
            {lang === 'id' 
              ? 'Informasi transparan mengenai syarat layanan, perlindungan privasi, dan aturan penyewaan scaffolding kami di wilayah Indonesia.'
              : 'Transparent information regarding our terms of service, privacy protection, and scaffolding rental rules in Indonesia.'}
          </p>
        </div>
      </div>

      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Sidebar Navigation */}
          <div className="lg:col-span-3 space-y-2">
            <div className="sticky top-28 bg-white dark:bg-charcoal-900 p-4 rounded-2xl shadow-sm border border-charcoal-200 dark:border-charcoal-800">
              <h3 className="text-xs font-bold text-charcoal-400 dark:text-charcoal-500 uppercase tracking-wider mb-4 px-3">
                {lang === 'id' ? 'Dokumen Legal' : 'Legal Documents'}
              </h3>
              <nav className="flex flex-col space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = slug === item.id;
                  
                  return (
                    <Link
                      key={item.id}
                      href={`/${lang}/legal/${item.id}`}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium text-sm
                        ${isActive 
                          ? 'bg-construction-500 text-charcoal-950 shadow-md shadow-construction-500/20 font-bold' 
                          : 'text-charcoal-600 dark:text-charcoal-300 hover:bg-charcoal-100 dark:hover:bg-charcoal-800'
                        }
                      `}
                    >
                      <Icon className={`w-5 h-5 ${isActive ? 'text-charcoal-950' : 'text-charcoal-400 dark:text-charcoal-500'}`} />
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-9">
            <div className="bg-white dark:bg-charcoal-900 rounded-3xl p-8 sm:p-12 shadow-sm border border-charcoal-200 dark:border-charcoal-800">
              <div className="border-b border-charcoal-100 dark:border-charcoal-800 pb-8 mb-10">
                <h2 className="text-3xl sm:text-4xl font-black text-charcoal-900 dark:text-white mb-3">
                  {content.title}
                </h2>
                <p className="text-charcoal-500 dark:text-charcoal-400 font-medium">
                  {content.lastUpdated}
                </p>
              </div>

              <div className="space-y-12">
                {content.sections.map((section, index) => (
                  <section key={index} className="scroll-mt-24">
                    <h3 className="text-xl font-bold text-charcoal-900 dark:text-white mb-4">
                      {section.heading}
                    </h3>
                    <p className="text-charcoal-700 dark:text-charcoal-300 leading-relaxed text-lg">
                      {section.content}
                    </p>
                  </section>
                ))}
              </div>
            </div>
          </div>

        </div>
      </main>

      <Footer dict={dict.footer} lang={lang} />
    </div>
  );
}

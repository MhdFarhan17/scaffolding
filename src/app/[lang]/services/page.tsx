import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getDictionary } from '@/lib/dictionary';
import { Locale } from '@/i18n.config';
import { Truck, Ruler, ShieldCheck, HardHat } from 'lucide-react';

export default async function ServicesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);

  const services = [
    {
      icon: <HardHat className="h-12 w-12 text-construction-500" />,
      title: dict.services.s1Title,
      desc: dict.services.s1Desc,
    },
    {
      icon: <Ruler className="h-12 w-12 text-construction-500" />,
      title: dict.services.s2Title,
      desc: dict.services.s2Desc,
    },
    {
      icon: <Truck className="h-12 w-12 text-construction-500" />,
      title: dict.services.s3Title,
      desc: dict.services.s3Desc,
    },
    {
      icon: <ShieldCheck className="h-12 w-12 text-construction-500" />,
      title: dict.services.s4Title,
      desc: dict.services.s4Desc,
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar dict={dict.navbar} lang={lang} />
      <main className="flex-1 bg-white dark:bg-charcoal-900 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl font-extrabold text-charcoal-900 dark:text-white mb-4">
              {dict.services.title}
            </h1>
            <p className="text-lg text-charcoal-600 dark:text-charcoal-300">
              {dict.services.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {services.map((service, idx) => (
              <div key={idx} className="flex gap-6 p-8 bg-charcoal-50 dark:bg-charcoal-800/50 rounded-2xl border border-charcoal-100 dark:border-charcoal-700">
                <div className="flex-shrink-0">
                  {service.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-charcoal-900 dark:text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-charcoal-600 dark:text-charcoal-300 leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer dict={dict.footer} lang={lang} />
    </div>
  );
}

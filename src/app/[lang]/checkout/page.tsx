import CheckoutForm from '@/components/CheckoutForm';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getDictionary } from '@/lib/dictionary';
import { Locale } from '@/i18n.config';

export const metadata = {
  title: 'Checkout | ScaffoldPro',
  description: 'Complete your scaffolding rental order.',
};

export default async function CheckoutPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar dict={dict.navbar} lang={lang} />
      <main className="flex-1 bg-white dark:bg-charcoal-900 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <h1 className="text-4xl font-extrabold text-charcoal-900 dark:text-white mb-2">{dict.checkout.title}</h1>
          <p className="text-charcoal-600 dark:text-charcoal-300 mb-12">
            {dict.checkout.subtitle}
          </p>
          <CheckoutForm dict={dict.checkout} lang={lang} />
        </div>
      </main>
      <Footer dict={dict.footer} lang={lang} />
    </div>
  );
}

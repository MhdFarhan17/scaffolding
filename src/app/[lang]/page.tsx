import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import WhyChooseUs from '@/components/WhyChooseUs';
import ProductGrid from '@/components/ProductGrid';
import CartDrawer from '@/components/CartDrawer';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import { getDictionary } from '@/lib/dictionary';
import { Locale } from '@/i18n.config';

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar dict={dict.navbar} lang={lang} />
      <main className="flex-1">
        <Hero dict={dict.hero} lang={lang} />
        <WhyChooseUs dict={dict.whyUs} />
        <ProductGrid dict={dict.catalog} limit={4} hideFilters={true} />
      </main>
      <Footer dict={dict.footer} lang={lang} />
      <CartDrawer dict={dict.cart} lang={lang} />
      <ScrollToTop />
    </div>
  );
}

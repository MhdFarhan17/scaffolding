import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductGrid from '@/components/ProductGrid';
import CartDrawer from '@/components/CartDrawer';
import { getDictionary } from '@/lib/dictionary';
import { Locale } from '@/i18n.config';

export const metadata = {
  title: 'Catalog | ScaffoldPro',
  description: 'Browse our comprehensive selection of premium scaffolding equipment.',
};

export default async function ProductsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar dict={dict.navbar} lang={lang} />
      <main className="flex-1 bg-white dark:bg-charcoal-900">
        {/* We reuse the ProductGrid but it has its own padding. 
            We can just render it directly here since it acts as a full section. */}
        <ProductGrid dict={dict.catalog} />
      </main>
      <Footer dict={dict.footer} lang={lang} />
      <CartDrawer dict={dict.cart} lang={lang} />
    </div>
  );
}

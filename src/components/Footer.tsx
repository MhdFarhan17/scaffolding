import Link from 'next/link';
import { HardHat } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default async function Footer({ dict, lang }: { dict: any, lang: string }) {
  const { data: settings } = await supabase.from('settings').select('*').single();

  return (
    <footer className="bg-charcoal-50 dark:bg-charcoal-900 py-12 text-charcoal-600 dark:text-charcoal-300 border-t border-charcoal-100 dark:border-charcoal-800 transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href={`/${lang}`} className="flex items-center gap-2 mb-4 group">
              <HardHat className="h-8 w-8 text-construction-500 transition-transform group-hover:scale-110" />
              <span className="text-xl font-extrabold tracking-tight text-charcoal-900 dark:text-white transition-colors">
                Scaffold<span className="text-construction-500">Pro</span>
              </span>
            </Link>
            <p className="text-sm">
              {dict.desc}
            </p>
          </div>
          <div>
            <h4 className="text-charcoal-900 dark:text-white font-bold mb-4">{dict.quickLinks}</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href={`/${lang}/products`} className="hover:text-construction-500 dark:hover:text-construction-400 transition-colors">{dict.links?.catalog || 'Catalog'}</Link></li>
              <li><Link href={`/${lang}/about`} className="hover:text-construction-500 dark:hover:text-construction-400 transition-colors">{dict.links?.about || 'About Us'}</Link></li>
              <li><Link href={`/${lang}#contact`} className="hover:text-construction-500 dark:hover:text-construction-400 transition-colors">{dict.links?.contact || 'Contact'}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-charcoal-900 dark:text-white font-bold mb-4">{dict.legal}</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href={`/${lang}/legal/terms`} className="hover:text-construction-500 dark:hover:text-construction-400 transition-colors">{dict.links?.terms || 'Terms of Service'}</Link></li>
              <li><Link href={`/${lang}/legal/privacy`} className="hover:text-construction-500 dark:hover:text-construction-400 transition-colors">{dict.links?.privacy || 'Privacy Policy'}</Link></li>
              <li><Link href={`/${lang}/legal/rental`} className="hover:text-construction-500 dark:hover:text-construction-400 transition-colors">{dict.links?.rental || 'Rental Agreement'}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-charcoal-900 dark:text-white font-bold mb-4">{dict.contact}</h4>
            <ul className="space-y-2 text-sm">
              <li>{settings?.address || 'Jl. Juanda 1B No.43C, Samarinda'}</li>
              <li>{settings?.email || 'admin@scaffoldpro.com'}</li>
              <li>+{settings?.whatsapp_number || '62 812 1190 0924'}</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-charcoal-200 dark:border-charcoal-800 mt-12 pt-8 text-sm text-center">
          &copy; {new Date().getFullYear()} ScaffoldPro. {dict.rights}
        </div>
      </div>
    </footer>
  );
}

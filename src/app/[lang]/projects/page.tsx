import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getDictionary } from '@/lib/dictionary';
import { Locale } from '@/i18n.config';
import ProjectGrid from '@/components/ProjectGrid';

export default async function ProjectsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar dict={dict.navbar} lang={lang} />
      <main className="flex-1 bg-white dark:bg-charcoal-900 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl font-extrabold text-charcoal-900 dark:text-white mb-4">
              {dict.projects.title}
            </h1>
            <p className="text-lg text-charcoal-600 dark:text-charcoal-300">
              {dict.projects.subtitle}
            </p>
          </div>

          <ProjectGrid dict={dict.projects} />
        </div>
      </main>
      <Footer dict={dict.footer} lang={lang} />
    </div>
  );
}

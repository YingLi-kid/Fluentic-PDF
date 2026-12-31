'use client';

import { useTranslations } from 'next-intl';
import { Github, ArrowUpRight } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { siteConfig } from '@/config/site';
import type { Locale } from '@/lib/i18n/config';

export default function ContactPageClient({ locale }: { locale: Locale }) {
  const t = useTranslations('contactPage');
  const w = useTranslations('workbench');
  return (
    <div className="min-h-screen flex flex-col">
      <Header locale={locale} />
      <main id="main-content" className="flex-1 max-w-xl mx-auto px-6 pt-40 pb-20 text-center">
        <Github className="mx-auto mb-5" size={40} />
        <h1 className="text-3xl font-bold">{t('hero.title')}</h1>
        <p className="my-5">{t('methods.github.description')}</p>
        <a className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl py-3 px-5"
          href={`${siteConfig.links.github}/issues`} target="_blank" rel="noopener noreferrer">
          {w('feedback')} · GitHub Issues <ArrowUpRight size={18} />
        </a>
        <p className="mt-6"><a href={siteConfig.links.source} className="underline">{w('source')}</a></p>
      </main>
      <Footer locale={locale}/>
    </div>
  );
}

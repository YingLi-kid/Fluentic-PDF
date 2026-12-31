'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getLanguagePreference } from '@/components/layout/LanguageSelector';
import { locales, defaultLocale } from '@/lib/i18n/config';

// Root page handles client-side redirection based on browser language
export default function RootPage() {
  const router = useRouter();

  useEffect(() => {
    try {
      const saved = getLanguagePreference();
      if (saved) {
        router.replace(`/${saved}`);
        return;
      }
      if (/^zh-(tw|hk|mo|hant)/i.test(navigator.language)) {
        router.replace('/zh-TW');
        return;
      }
      const browserLang = navigator.language;
      const primaryLang = browserLang.split('-')[0];

      // Check if the language is supported
      if ((locales as readonly string[]).includes(primaryLang)) {
        router.replace(`/${primaryLang}`);
      } else {
        router.replace(`/${defaultLocale}`);
      }
    } catch (error) {
      // Fallback to default locale if anything goes wrong
      router.replace(`/${defaultLocale}`);
    }
  }, [router]);

  return <main className="grid min-h-screen place-items-center"><a href="/en/" className="text-xl font-bold">Fluentic PDF</a></main>;
}

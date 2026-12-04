import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import { useLocale } from '@/hooks/useLocale';

export const DocumentMeta = () => {
  const { t } = useTranslation();
  const { language } = useLocale();
  const description = t('meta.description');
  const imageAlt = t('meta.imageAlt');
  const title = t('meta.title');

  useEffect(() => {
    document.title = title;
    document.documentElement.lang = language;

    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:image:alt"]')?.setAttribute('content', imageAlt);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', title);
    document
      .querySelector('meta[name="twitter:description"]')
      ?.setAttribute('content', description);
    document.querySelector('meta[name="twitter:image:alt"]')?.setAttribute('content', imageAlt);
    document
      .querySelector('meta[property="og:locale"]')
      ?.setAttribute('content', language === 'en' ? 'en_US' : 'es_419');
    document
      .querySelector('meta[property="og:locale:alternate"]')
      ?.setAttribute('content', language === 'en' ? 'es_419' : 'en_US');
  }, [description, imageAlt, language, title]);

  return null;
};

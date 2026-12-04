import { useTranslation } from 'react-i18next';

import type { Language } from '@/services/i18n/types';

import { chooseAppLanguage } from '@/services/i18n';

const isLanguage = (value: string | undefined): value is Language =>
  value === 'en' || value === 'es';

export const useLocale = () => {
  const { i18n } = useTranslation();
  const language: Language = isLanguage(i18n.resolvedLanguage) ? i18n.resolvedLanguage : 'en';

  const changeLanguage = (nextLanguage: Language) => {
    void chooseAppLanguage(nextLanguage);
  };

  return { changeLanguage, language };
};

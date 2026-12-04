import { useTranslation } from 'react-i18next';

export const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="site-footer">
      <div className="site-wrap">
        <span>{t('nav.shortName')}</span>
        <span>{t('footer.note')}</span>
      </div>
    </footer>
  );
};

import { Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import type { Language } from '@/services/i18n/types';

import { useLocale } from '@/hooks/useLocale';
import { useTheme } from '@/hooks/useTheme';

import type { NavigationItem } from './types';

const languageOptions: Language[] = ['es', 'en'];
const sectionIds = ['about', 'experience', 'projects', 'skills', 'process', 'contact'];

export const Header = () => {
  const { t } = useTranslation();
  const { changeLanguage, language } = useLocale();
  const { theme, toggleTheme } = useTheme();
  const [activeId, setActiveId] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  const items: NavigationItem[] = [
    { href: '#about', label: t('nav.about') },
    { href: '#experience', label: t('nav.experience') },
    { href: '#projects', label: t('nav.projects') },
    { href: '#skills', label: t('nav.skills') },
    { href: '#process', label: t('nav.process') },
    { href: '#contact', label: t('nav.contact') },
  ];

  useEffect(() => {
    const updateActiveSection = () => {
      const marker = 140;
      let current = '';

      sectionIds.forEach((id) => {
        const section = document.getElementById(id);

        if (section && section.getBoundingClientRect().top <= marker) {
          current = `#${id}`;
        }
      });

      setActiveId(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateActiveSection);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        menuButton.current?.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className="site-header">
      <a className="skip-link" href="#content">
        {t('nav.skip')}
      </a>
      <div className="site-bar site-wrap">
        <a className="brand" href="#top">
          <span aria-hidden="true" className="brand-mark">
            MU
          </span>
          <span className="brand-name">{t('nav.shortName')}</span>
        </a>
        <nav aria-label={t('nav.label')} className="nav-desk">
          {items.map((item) => (
            <a
              aria-current={activeId === item.href ? 'true' : undefined}
              href={item.href}
              key={item.href}
              onClick={() => {
                setActiveId(item.href);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="tools">
          <div aria-label={t('language.label')} className="lang" role="group">
            {languageOptions.map((option) => (
              <button
                aria-pressed={language === option}
                key={option}
                onClick={() => {
                  changeLanguage(option);
                }}
                type="button"
              >
                {t(`language.${option}`)}
              </button>
            ))}
          </div>
          <button
            aria-label={theme === 'dark' ? t('theme.light') : t('theme.dark')}
            className="icon-btn"
            onClick={toggleTheme}
            title={theme === 'dark' ? t('theme.light') : t('theme.dark')}
            type="button"
          >
            {theme === 'dark' ? (
              <Sun aria-hidden="true" size={16} />
            ) : (
              <Moon aria-hidden="true" size={16} />
            )}
          </button>
          <button
            aria-controls="mobile-navigation"
            aria-expanded={isOpen}
            aria-label={isOpen ? t('nav.close') : t('nav.open')}
            className="icon-btn menu-btn"
            onClick={() => {
              setIsOpen((current) => !current);
            }}
            ref={menuButton}
            type="button"
          >
            {isOpen ? <X aria-hidden="true" size={16} /> : <Menu aria-hidden="true" size={16} />}
          </button>
        </div>
      </div>
      {isOpen ? (
        <nav aria-label={t('nav.label')} className="nav-mob site-wrap" id="mobile-navigation">
          {items.map((item) => (
            <a
              aria-current={activeId === item.href ? 'true' : undefined}
              href={item.href}
              key={item.href}
              onClick={() => {
                setActiveId(item.href);
                closeMenu();
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  );
};

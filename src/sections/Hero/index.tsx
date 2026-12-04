import type { CSSProperties } from 'react';

import { useTranslation } from 'react-i18next';

import { EditorPane } from '@/components/EditorPane';
import { useLocale } from '@/hooks/useLocale';
import { getCvPath } from '@/utils/links';

const Pun = ({ children }: { children: string }) => <span className="tk-pun">{children}</span>;
const Str = ({ children }: { children: string }) => (
  <span className="tk-str">{`"${children}"`}</span>
);

export const Hero = () => {
  const { t } = useTranslation();
  const { language } = useLocale();
  const stack = t('hero.stack', { returnObjects: true });
  const stackItems = Array.isArray(stack) ? (stack as string[]) : [];

  const codeLines = [
    <>
      <span className="tk-kw">const</span> marlon <Pun>=</Pun> <Pun>{'{'}</Pun>
    </>,
    <>
      {'  role'}
      <Pun>:</Pun> <Str>{t('hero.role')}</Str>
      <Pun>,</Pun>
    </>,
    <>
      {'  name'}
      <Pun>:</Pun> <Str>{t('hero.name')}</Str>
      <Pun>,</Pun>
    </>,
    <>
      {'  stack'}
      <Pun>: [</Pun>
      {stackItems.map((item, index) => (
        <span key={item}>
          {index > 0 ? <Pun>, </Pun> : null}
          <Str>{item}</Str>
        </span>
      ))}
      <Pun>],</Pun>
    </>,
    <>
      {'  builds'}
      <Pun>:</Pun> <Str>{t('hero.codeBuilds')}</Str>
      <Pun>,</Pun>
    </>,
    <>
      {'  available'}
      <Pun>:</Pun> <Str>{t('hero.codeAvailability')}</Str>
    </>,
    <>
      <Pun>{'};'}</Pun>
      <span aria-hidden="true" className="tk-cur" />
    </>,
  ];

  return (
    <section className="hero">
      <div className="site-wrap hero-grid">
        <div>
          <p className="eyebrow">{t('hero.role')}</p>
          <div className="rule" />
          <h1 className="hero-title">{t('hero.name')}</h1>
          {stackItems.length > 0 ? (
            <ul className="chips">
              {stackItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
          <p className="lede">{t('hero.summary')}</p>
          <p className="avail">{t('hero.availability')}</p>
          <div className="actions">
            <a className="btn btn-primary" href="#contact">
              {t('hero.contact')}
            </a>
            <a className="btn btn-ghost" href="#projects">
              {t('hero.projects')}
            </a>
            <a className="btn btn-ghost" download href={getCvPath(language)}>
              {t('hero.downloadCv')}
            </a>
          </div>
        </div>
        <EditorPane
          extension="stack.ts"
          file="marlon.ts"
          status={
            <>
              <span>TypeScript</span>
              <span>{`UTF-8 · ${language.toUpperCase()}`}</span>
            </>
          }
        >
          {codeLines.map((line, index) => (
            <div className="ln" key={index} style={{ '--i': index } as CSSProperties}>
              {line}
            </div>
          ))}
        </EditorPane>
      </div>
    </section>
  );
};

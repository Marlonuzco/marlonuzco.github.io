import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { EditorPane, PaneHead } from '@/components/EditorPane';
import { Section } from '@/components/Section';
import { SectionHeading } from '@/components/SectionHeading';
import { portraitSources } from '@/utils/links';

import type { Fact } from './types';

export const About = () => {
  const { t } = useTranslation();
  const facts = t('about.facts', { returnObjects: true }) as Fact[];
  const [photoState, setPhotoState] = useState<'error' | 'loaded' | 'loading'>('loading');

  return (
    <Section id="about">
      <SectionHeading title={t('about.title')} />
      <div className="split">
        <EditorPane file="about.md">
          <p className="ln tx-body">{t('about.summary')}</p>
          <div className="mt-[1.1rem]">
            {facts.map((fact) => (
              <p className="ln fm" key={fact.label}>
                <span className="k">{fact.label}:</span>
                <span className="v">{fact.value}</span>
              </p>
            ))}
            <p className="ln fm">
              <span className="k">{t('about.languagesTitle')}:</span>
              <span className="v">{t('about.spanish')}</span>
            </p>
            <p className="ln fm">
              <span aria-hidden="true" className="k" />
              <span className="v">{t('about.english')}</span>
            </p>
          </div>
        </EditorPane>
        <figure className={`pane photo ${photoState === 'loaded' ? 'has-photo' : ''}`.trim()}>
          <PaneHead file="marlon.jpg" />
          <div className="photo-frame">
            <svg aria-hidden="true" className="photo-placeholder" fill="none" viewBox="0 0 200 240">
              <circle cx="100" cy="88" r="36" stroke="currentColor" strokeWidth="1.5" />
              <path
                d="M42 196c8-36 30-54 58-54s50 18 58 54"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.5"
              />
            </svg>
            {photoState === 'error' ? null : (
              <picture>
                <source srcSet={portraitSources.webp} type="image/webp" />
                <img
                  alt={t('about.photoAlt')}
                  decoding="async"
                  height={1000}
                  onError={() => {
                    setPhotoState('error');
                  }}
                  onLoad={() => {
                    setPhotoState('loaded');
                  }}
                  src={portraitSources.jpg}
                  style={photoState === 'loaded' ? undefined : { opacity: 0 }}
                  width={800}
                />
              </picture>
            )}
          </div>
          <div aria-hidden="true" className="pane-status">
            <span>marlon.jpg · 4:5</span>
          </div>
        </figure>
      </div>
    </Section>
  );
};

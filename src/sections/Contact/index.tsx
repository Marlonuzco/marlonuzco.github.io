import { ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { EditorPane } from '@/components/EditorPane';
import { ExternalLink } from '@/components/ExternalLink';
import { Section } from '@/components/Section';
import { SectionHeading } from '@/components/SectionHeading';
import { contactLinks } from '@/utils/links';

type AccountNote = {
  after: string;
  before: string;
  handle: string;
};

export const Contact = () => {
  const { t } = useTranslation();
  const focoAccount = t('contact.focoAccount', { returnObjects: true }) as AccountNote;
  const newTab = <span className="sr-only">{` ${t('contact.newTab')}`}</span>;
  const arrow = (
    <span className="arr">
      <ArrowUpRight aria-hidden="true" size={16} />
    </span>
  );

  return (
    <Section id="contact">
      <SectionHeading intro={t('contact.intro')} title={t('contact.title')} />
      <EditorPane bodyClassName="tight rows" file="contact.sh">
        <a className="ln row-link" href={contactLinks.email}>
          <span className="k">{t('contact.email')}</span>
          <span className="val">{t('contact.address')}</span>
          {arrow}
        </a>
        <ExternalLink className="ln row-link" href={contactLinks.linkedin}>
          <span className="k">{t('contact.linkedin')}</span>
          <span className="val">
            {t('contact.linkedinHandle')}
            {newTab}
          </span>
          {arrow}
        </ExternalLink>
        <ExternalLink className="ln row-link" href={contactLinks.github}>
          <span className="k">{t('contact.github')}</span>
          <span className="val">
            {t('contact.githubHandle')}
            {newTab}
          </span>
          {arrow}
        </ExternalLink>
        <ExternalLink className="ln row-link" href={contactLinks.githubFoco}>
          <span className="k">{t('contact.githubFoco')}</span>
          <span className="val">
            {t('contact.githubFocoHandle')}
            {newTab}
          </span>
          {arrow}
        </ExternalLink>
        <p className="ln tx-body">
          {[
            focoAccount.before,
            <ExternalLink
              className="account-link"
              href={contactLinks.githubFoco}
              key={focoAccount.handle}
            >
              {focoAccount.handle}
            </ExternalLink>,
            focoAccount.after,
          ]}
        </p>
      </EditorPane>
    </Section>
  );
};

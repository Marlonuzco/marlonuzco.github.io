import { useTranslation } from 'react-i18next';

import { EditorPane } from '@/components/EditorPane';
import { Section } from '@/components/Section';
import { SectionHeading } from '@/components/SectionHeading';

import type { ProcessStep } from './types';

import { Step } from './Step';

export const Process = () => {
  const { t } = useTranslation();
  const steps = t('process.steps', { returnObjects: true }) as ProcessStep[];

  return (
    <Section id="process">
      <SectionHeading intro={t('process.intro')} title={t('process.title')} />
      <EditorPane className="term" extension="process" file="zsh">
        <ol className="steps">
          {steps.map((step, index) => (
            <Step index={index} key={step.title} step={step} />
          ))}
        </ol>
        <p className="ln ln-nn tx-comment tx-small mt-[1.4rem]">{`// ${t('process.note')}`}</p>
      </EditorPane>
    </Section>
  );
};

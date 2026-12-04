import { useTranslation } from 'react-i18next';

import { PaneHead } from '@/components/EditorPane';
import { Section } from '@/components/Section';
import { SectionHeading } from '@/components/SectionHeading';

import type { ExperienceJob } from './types';

import { Job } from './Job';

export const Experience = () => {
  const { t } = useTranslation();
  const jobs = t('experience.jobs', { returnObjects: true }) as ExperienceJob[];

  return (
    <Section id="experience">
      <SectionHeading intro={t('experience.intro')} title={t('experience.title')} />
      <div className="exp-grid">
        <div className="pane">
          <PaneHead file="experience.ts" />
          <div className="pane-body">
            {jobs.map((job, index) => (
              <Job index={index} job={job} key={job.company} />
            ))}
          </div>
        </div>
        <nav aria-label={t('experience.title')} className="pane outline">
          <PaneHead file="outline" />
          <ul>
            {jobs.map((job, index) => (
              <li key={job.company}>
                <a href={`#job-${index}`}>
                  <span className="oc">{job.company}</span>
                  <span className="op">{job.period}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </Section>
  );
};

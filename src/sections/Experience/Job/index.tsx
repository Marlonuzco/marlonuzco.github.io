import type { JobProps } from '@/sections/Experience/types';

import { ExternalLink } from '@/components/ExternalLink';
import { contactLinks } from '@/utils/links';

const commentMark = '//';

export const Job = ({ index, job }: JobProps) => (
  <article className="job" id={`job-${index}`}>
    <div className="ln tx-heading job-top">
      <h3>{job.company}</h3>
      <span className="period">{job.period}</span>
    </div>
    <p className="ln tx-small">{job.role}</p>
    <p className="ln tx-small">{job.location}</p>
    <p className="ln ln-gap tx-body sum">{job.summary}</p>
    {job.account ? (
      <p className="ln tx-body">
        {[
          job.account.before,
          <ExternalLink
            className="account-link"
            href={contactLinks.githubFoco}
            key={job.account.handle}
          >
            {job.account.handle}
          </ExternalLink>,
          job.account.after,
        ]}
      </p>
    ) : null}
    {job.overview ? <p className="ln tx-small">{job.overview}</p> : null}
    {job.modules?.map((module) => (
      <div className="mod" key={module.title}>
        <h4 className="ln mod-title">
          <span aria-hidden="true">{commentMark}</span>
          {module.title}
        </h4>
        <ul>
          {module.items.map((item) => (
            <li className="ln ln-li tx-small" key={item}>
              {item}
            </li>
          ))}
        </ul>
      </div>
    ))}
    {job.highlights.length > 0 ? (
      <ul className={job.modules ? 'job-close' : 'job-list'}>
        {job.highlights.map((highlight) => (
          <li className="ln ln-li tx-small" key={highlight}>
            {highlight}
          </li>
        ))}
      </ul>
    ) : null}
  </article>
);

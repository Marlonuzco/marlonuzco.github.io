import type { SectionHeadingProps } from './types';

const commentMark = '//';

export const SectionHeading = ({ intro, title }: SectionHeadingProps) => (
  <div className="sec-head">
    <h2 className="sec-title">{title}</h2>
    {intro ? (
      <p className="comment">
        <span aria-hidden="true">{commentMark}</span>
        <span>{intro}</span>
      </p>
    ) : null}
  </div>
);

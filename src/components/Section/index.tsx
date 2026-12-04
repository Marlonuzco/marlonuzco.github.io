import type { SectionProps } from './types';

export const Section = ({ children, id }: SectionProps) => (
  <section className="page-section" id={id}>
    <div className="site-wrap">{children}</div>
  </section>
);

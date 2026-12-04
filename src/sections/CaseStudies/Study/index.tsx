import type { StudyProps } from '@/sections/CaseStudies/types';

import { PaneHead } from '@/components/EditorPane';

export const Study = ({
  decisionsLabel,
  item,
  problemLabel,
  solutionLabel,
  technologiesLabel,
}: StudyProps) => (
  <article className="pane">
    <PaneHead file={`${item.id}.ts`} />
    <div className="case-grid">
      <div className="pane-body">
        <p className="ln tx-comment tx-small">{`// ${item.context}`}</p>
        <h3 className="ln tx-heading">{item.title}</h3>
        <h4 className="ln ln-gap tx-label">{problemLabel}</h4>
        <p className="ln tx-body">{item.problem}</p>
        <h4 className="ln ln-gap tx-label">{solutionLabel}</h4>
        <p className="ln tx-body">{item.solution}</p>
        <h4 className="ln ln-gap tx-label">{decisionsLabel}</h4>
        <ul>
          {item.decisions.map((decision) => (
            <li className="ln ln-li tx-small" key={decision}>
              {decision}
            </li>
          ))}
        </ul>
      </div>
      <div className="side-panel">
        <h4 className="tx-label">{technologiesLabel}</h4>
        <ul className="chips">
          {item.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      </div>
    </div>
  </article>
);

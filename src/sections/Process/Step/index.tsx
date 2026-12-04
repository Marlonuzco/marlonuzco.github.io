import type { StepProps } from '@/sections/Process/types';

export const Step = ({ index, step }: StepProps) => (
  <li>
    <h3 className="ln step">
      <span className="step-n">{String(index + 1).padStart(2, '0')}</span>
      <span className="step-t">{step.title}</span>
    </h3>
    <p className="ln ln-nn desc">{step.description}</p>
  </li>
);

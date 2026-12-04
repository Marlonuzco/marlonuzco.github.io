import type { ReactNode } from 'react';

export type EditorPaneProps = {
  bodyClassName?: string;
  children: ReactNode;
  className?: string;
  extension?: string;
  file: string;
  status?: ReactNode;
};

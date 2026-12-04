import type { EditorPaneProps } from './types';

export const PaneHead = ({ extension, file }: Pick<EditorPaneProps, 'extension' | 'file'>) => (
  <div aria-hidden="true" className="pane-head">
    <span className="pane-dots">
      <i />
      <i />
      <i />
    </span>
    <span className="tab on">{file}</span>
    {extension ? <span className="tab ext">{extension}</span> : null}
  </div>
);

export const EditorPane = ({
  bodyClassName = '',
  children,
  className = '',
  extension,
  file,
  status,
}: EditorPaneProps) => (
  <div className={`pane ${className}`.trim()}>
    <PaneHead extension={extension} file={file} />
    <div className={`pane-body ${bodyClassName}`.trim()}>{children}</div>
    {status ? (
      <div aria-hidden="true" className="pane-status">
        {status}
      </div>
    ) : null}
  </div>
);

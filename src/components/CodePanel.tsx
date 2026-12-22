import { CopyButton } from "./CopyButton";
import { highlightSnippet } from "../lib/highlight-lite";

interface CodePanelProps {
  code: string;
  language?: string;
  title?: string;
  copyable?: boolean;
  className?: string;
}

export function CodePanel({
  code,
  language = "javascript",
  title,
  copyable = true,
  className = "",
}: CodePanelProps) {
  const html = highlightSnippet(code, language);

  return (
    <div className={`code-panel syntax-scope ${className}`}>
      <div className="code-panel-head">
        <span className="code-panel-title">
          <span className="code-panel-dot" aria-hidden="true" />
          {title ?? language}
        </span>
        {copyable ? <CopyButton text={code} iconOnly className="code-panel-copy" /> : null}
      </div>
      <pre className="code-panel-pre">
        <code className="hljs" dangerouslySetInnerHTML={{ __html: html }} />
      </pre>
    </div>
  );
}

import { useEffect, useRef } from "react";
import type { Theme } from "../data/themes";

interface ThemePreviewProps {
  theme: Theme;
  html: string;
  className?: string;
}

export function ThemePreview({ theme, html, className = "" }: ThemePreviewProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const root = host.shadowRoot ?? host.attachShadow({ mode: "open" });
    const background = theme.backgroundImage ?? theme.background;
    root.innerHTML = `<style>${theme.css}
      :host { display: block; height: 100%; }
      pre { margin: 0; }
      pre code.hljs {
        display: block;
        height: 100%;
        overflow: hidden;
        padding: 16px 18px;
        font-family: var(--font-mono), ui-monospace, monospace;
        font-size: 10.5px;
        line-height: 1.78;
        white-space: pre;
        background: transparent;
        color: ${theme.foreground};
      }
    </style><div style="height:100%;background:${background}"><pre><code class="hljs">${html}</code></pre></div>`;
  }, [theme, html]);

  return <div ref={hostRef} className={className} aria-hidden="true" />;
}

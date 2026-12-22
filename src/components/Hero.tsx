import { useRef, useState, type PointerEvent } from "react";
import { Code2, Terminal } from "lucide-react";
import { heroSnippet } from "../data/examples";
import { highlightSnippet } from "../lib/highlight-lite";

const heroHtml = highlightSnippet(heroSnippet, "javascript");

const legend = [
  { key: "kw", label: "关键字", color: "var(--tok-kw)" },
  { key: "str", label: "字符串", color: "var(--tok-str)" },
  { key: "fn", label: "函数", color: "var(--tok-fn)" },
  { key: "com", label: "注释", color: "var(--tok-com)" },
  { key: "num", label: "数字", color: "var(--tok-num)" },
] as const;

const stats = [
  { value: "194", label: "种内置语言" },
  { value: "266", label: "套官方主题" },
  { value: "36", label: "种常用子集语言" },
  { value: "0", label: "运行时依赖" },
] as const;

export function Hero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const activeFocus = hovered ?? pinned;

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    const target = stageRef.current;
    if (!target) return;
    const rect = target.getBoundingClientRect();
    target.style.setProperty("--mx", `${((event.clientX - rect.left) / rect.width) * 100}%`);
    target.style.setProperty("--my", `${((event.clientY - rect.top) / rect.height) * 100}%`);
  }

  return (
    <section id="top" className="hero" onPointerMove={handlePointerMove}>
      <div className="hero-aura" aria-hidden="true" />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <div className="hero-badge">
            <span className="hero-badge-dot" aria-hidden="true" />
            <span>v11.13.0</span>
            <span className="hero-badge-sep" aria-hidden="true" />
            <span>零依赖语法高亮引擎</span>
          </div>

          <h1 className="hero-title">
            <span className="hero-title-line">让代码，</span>
            <span className="hero-title-line">
              <em className="hero-title-glow">自己发光</em>
              <span className="hero-title-period">。</span>
            </span>
          </h1>

          <p className="hero-lead">
            Highlight.js 是零依赖的 JavaScript 语法高亮库。
            <span className="hero-lead-highlight">
              内置 <strong>194 种语言</strong>与 <strong>266 套主题</strong>
            </span>
            ，自动识别代码语言，在浏览器与 Node.js 中开箱即用。
          </p>

          <div className="hero-actions">
            <a href="#playground" className="btn btn-primary">
              <Code2 size={17} strokeWidth={2} />
              在线试一下
            </a>
            <a href="#start" className="btn btn-secondary">
              <Terminal size={16} strokeWidth={1.9} />5 分钟上手
            </a>
            <a
              href="https://github.com/highlightjs/highlight.js"
              className="text-link hero-gh"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </div>

          <dl className="hero-stats">
            {stats.map((stat) => (
              <div key={stat.label} className="hero-stat">
                <dt className="hero-stat-value">{stat.value}</dt>
                <dd className="hero-stat-label">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-stage" ref={stageRef} aria-label="Highlight.js 高亮效果演示">
          <div className="hero-stage-glow" aria-hidden="true" />
          <div className="hero-ring hero-ring-a" aria-hidden="true" />
          <div className="hero-ring hero-ring-b" aria-hidden="true" />

          <div className="hero-window">
            <div className="hero-window-bar">
              <div className="window-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="hero-window-file">demo.js</span>
              <span className="hero-window-tag">
                <span className="live-dot" aria-hidden="true" />
                auto detect
              </span>
            </div>

            <pre className="hero-code syntax-scope" data-focus={activeFocus ?? undefined}>
              <code className="hljs" dangerouslySetInnerHTML={{ __html: heroHtml }} />
            </pre>

            <div className="hero-legend">
              <span className="hero-legend-label">点亮语法</span>
              <div className="hero-legend-items">
                {legend.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    className={`legend-chip ${pinned === item.key ? "is-pinned" : ""} ${
                      activeFocus === item.key ? "is-active" : ""
                    }`}
                    aria-pressed={pinned === item.key}
                    onMouseEnter={() => setHovered(item.key)}
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => setHovered(item.key)}
                    onBlur={() => setHovered(null)}
                    onClick={() => setPinned((value) => (value === item.key ? null : item.key))}
                  >
                    <span
                      className="legend-dot"
                      style={{ background: item.color }}
                      aria-hidden="true"
                    />
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="hero-result-card" aria-hidden="true">
            <span className="live-dot" />
            <div>
              <span className="hero-result-kicker">自动识别结果</span>
              <span className="hero-result-value">JavaScript · relevance 12</span>
            </div>
          </div>

          <span className="hero-float-chip hero-chip-python" aria-hidden="true">
            <i style={{ background: "#ffd166" }} />
            Python
          </span>
          <span className="hero-float-chip hero-chip-rust" aria-hidden="true">
            <i style={{ background: "#ff7a59" }} />
            Rust
          </span>
          <span className="hero-float-chip hero-chip-odin" aria-hidden="true">
            <i style={{ background: "#b892ff" }} />
            Odin
          </span>
          <span className="hero-float-chip hero-chip-sql" aria-hidden="true">
            <i style={{ background: "#6bd5ff" }} />
            SQL
          </span>
        </div>
      </div>
    </section>
  );
}

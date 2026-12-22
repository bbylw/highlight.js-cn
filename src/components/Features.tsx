import type { CSSProperties } from "react";
import { SectionHeading } from "./SectionHeading";
import { themes } from "../data/themes";

const candidates = [
  { name: "JavaScript", score: 92, color: "#ffd166" },
  { name: "TypeScript", score: 86, color: "#6bd5ff" },
  { name: "C", score: 34, color: "#ff8a5b" },
  { name: "PHP", score: 16, color: "#b892ff" },
];

const languageChips = [
  { label: "TypeScript", color: "#6bd5ff" },
  { label: "Rust", color: "#ff7a59" },
  { label: "Python", color: "#ffd166" },
  { label: "HTML", color: "#ff6b9a" },
  { label: "Odin", color: "#b892ff", badge: "11.13" },
  { label: "Dockerfile", color: "#b8f26d" },
  { label: "LaTeX", color: "#ffb454" },
  { label: "SQL", color: "#70d6c4" },
];

const modernPoints = [
  <>
    <code>highlightAll({"{ root }"})</code> 把高亮范围限定到 Shadow DOM 或任意根节点。
  </>,
  <>
    新增 <strong>Odin</strong> 语法，并补齐现代 CSS 选择器、锚点定位与 <code>@scope</code>。
  </>,
  <>针对多种正则回溯路径完成加固，面对不可信代码也更稳妥。</>,
  <>浏览器、Node.js 与 Web Worker 共用同一套 API 与语法定义。</>,
];

export function Features() {
  const palette = themes.map((theme) => theme.background);

  return (
    <section id="features" className="section features-section">
      <div className="wrap">
        <SectionHeading
          index="01"
          kicker="Core Strengths"
          title={
            <>
              不用复杂配置，
              <br />
              <span className="title-accent">颜色自然就位。</span>
            </>
          }
          desc="从自动识别到主题切换，Highlight.js 把语法高亮里最琐碎的部分收进一个轻量内核，只留下一个简单而可靠的接口。"
        />

        <div className="bento">
          <article className="bento-card card-detect" data-reveal>
            <div className="card-topline">
              <span className="tag">AUTO DETECTION</span>
              <code className="api-chip">hljs.highlightAuto(source)</code>
            </div>
            <div className="detect-copy">
              <h3 className="card-title">
                不用声明，
                <br />
                它自己看得懂。
              </h3>
              <p className="card-desc">
                传入一段陌生代码，highlightAuto() 会给候选语法打分，返回最可能的语言与 relevance
                相关度。也可以传入 languageSubset，把猜测范围收窄到你信任的几种。
              </p>
            </div>

            <div className="detect-demo" aria-hidden="true">
              <div className="detect-code">
                <span className="syntax-scope">
                  <span className="hljs-keyword">const</span> ring ={" "}
                  <span className="hljs-title function_">xs</span>.
                  <span className="hljs-title function_">filter</span>(
                  <span className="hljs-literal">Boolean</span>);
                </span>
              </div>
              <div className="detect-bars">
                {candidates.map((item, index) => (
                  <div className="detect-row" key={item.name}>
                    <span className="detect-name">{item.name}</span>
                    <span className="detect-track">
                      <span
                        className="detect-fill"
                        style={
                          {
                            width: `${item.score}%`,
                            background: item.color,
                            animationDelay: `${index * 0.12}s`,
                          } as CSSProperties
                        }
                      />
                    </span>
                    <span className="detect-score">{item.score}</span>
                  </div>
                ))}
              </div>
            </div>
          </article>

          <article className="bento-card card-zero" data-reveal>
            <div className="card-topline">
              <span className="tag">ZERO DEPENDENCY</span>
            </div>
            <div className="zero-visual" aria-hidden="true">
              <span className="zero-ring" />
              <span className="zero-number">0</span>
              <span className="zero-caption">runtime deps</span>
            </div>
            <h3 className="card-title">零依赖，轻装上阵。</h3>
            <p className="card-desc">
              没有框架，也没有运行时依赖。按需引入语法，或在 Node.js 里一次性加载全部 194 种语言。
            </p>
            <div className="zero-platforms">
              <span>Browser</span>
              <span>Node.js</span>
              <span>Web Worker</span>
            </div>
          </article>

          <article className="bento-card card-langs" data-reveal>
            <div className="card-topline">
              <span className="tag">LANGUAGES</span>
              <span className="card-count">194</span>
            </div>
            <h3 className="card-title">
              194 种语言，
              <br />
              总有一种你会写。
            </h3>
            <p className="card-desc">
              从 TypeScript、Rust 到 Dockerfile、LaTeX，核心语法定义全部内置；常用 36 种语言组成轻量
              common 子集。
            </p>
            <div className="lang-cloud" aria-hidden="true">
              {languageChips.map((chip) => (
                <span className="lang-chip" key={chip.label}>
                  <i style={{ background: chip.color }} />
                  {chip.label}
                  {chip.badge ? <em>{chip.badge}</em> : null}
                </span>
              ))}
            </div>
            <a href="#languages" className="text-link card-link">
              浏览全部 194 种语言
            </a>
          </article>

          <article className="bento-card card-themes" data-reveal>
            <div className="card-topline">
              <span className="tag">THEMES</span>
              <span className="card-count">266</span>
            </div>
            <h3 className="card-title">266 种表情，同一段代码。</h3>
            <p className="card-desc">
              90 套原创主题与 176 套 Base16 配色，全部只是普通的 CSS。换一套样式表，就换一种心情。
            </p>
            <div className="palette-strip" aria-hidden="true">
              {palette.map((color, index) => (
                <span
                  key={`${color}-${index}`}
                  className="palette-tile"
                  style={{ background: color }}
                >
                  <i />
                  <i />
                  <i />
                </span>
              ))}
            </div>
            <a href="#themes" className="text-link card-link">
              浏览主题画廊
            </a>
          </article>

          <article className="bento-card card-modern" data-reveal>
            <div className="card-topline">
              <span className="tag">MODERN WEB</span>
              <span className="version-badge">v11.13.0</span>
            </div>
            <h3 className="card-title">为现代 Web 而生。</h3>
            <ul className="modern-list">
              {modernPoints.map((point, index) => (
                <li key={index}>
                  <span className="check-mark" aria-hidden="true">
                    ✓
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

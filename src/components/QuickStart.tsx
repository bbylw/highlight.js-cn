import { useState, type KeyboardEvent } from "react";
import { CodePanel } from "./CodePanel";
import { CopyButton } from "./CopyButton";
import { SectionHeading } from "./SectionHeading";

const tabs = [
  {
    id: "cdn",
    label: "CDN 引入",
    filename: "index.html",
    language: "xml",
    lead: "两行标签加上一次 highlightAll()，任何静态页面都能立刻拥有语法高亮。",
    note: "适合博客、文档与不想引入构建工具的项目。默认构建已经包含 36 种常用语言。",
    code: `<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/highlightjs/cdn-release@11.13.0/build/styles/github-dark.min.css" />
<script src="https://cdn.jsdelivr.net/gh/highlightjs/cdn-release@11.13.0/build/highlight.min.js"></script>
<script>hljs.highlightAll();</script>

<pre><code class="language-typescript">const glow = true;</code></pre>`,
  },
  {
    id: "esm",
    label: "按需引入",
    filename: "highlight.ts",
    language: "typescript",
    lead: "只打包用到的语法与主题，体积最小，适合现代前端工程。",
    note: "highlight.js/lib/core 只带内核。每种语言单独引入并注册一次，就可以反复调用。",
    code: `import hljs from "highlight.js/lib/core";
import typescript from "highlight.js/lib/languages/typescript";
import "highlight.js/styles/github-dark.css";

hljs.registerLanguage("typescript", typescript);

const { value } = hljs.highlight(source, {
  language: "typescript",
});

document.querySelector("code")!.innerHTML = value;`,
  },
  {
    id: "common",
    label: "Common 子集",
    filename: "app.js",
    language: "javascript",
    lead: "常用 36 种语言开箱即用，同时保留自动识别能力，是大多数项目的默认选择。",
    note: "common 子集覆盖 JavaScript、TypeScript、Python、Rust、Go、HTML、CSS、SQL 等日常语言。",
    code: `import hljs from "highlight.js/lib/common";
import "highlight.js/styles/github-dark.css";

// 自动识别并高亮页面里所有 <pre><code>
hljs.highlightAll();

// 也可以手动指定语言
const html = hljs.highlight(source, {
  language: "rust",
}).value;`,
  },
  {
    id: "node",
    label: "Node.js",
    filename: "render.mjs",
    language: "javascript",
    lead: "在服务端渲染、构建脚本或 CLI 中直接使用同一套 API。",
    note: "Node.js 中同样支持 highlightAuto()，还可以用 languageSubset 限定候选语言。",
    code: `import hljs from "highlight.js";

const html = hljs.highlight("const glow = true;", {
  language: "javascript",
}).value;

const result = hljs.highlightAuto("<h1>Hello</h1>", [
  "xml",
  "javascript",
]);

console.log(result.language, result.relevance);`,
  },
] as const;

const tips = [
  {
    title: "指定语言",
    code: '<pre><code class="language-rust">',
    desc: "在 code 标签上声明语言，highlightAll() 会按名称或别名自动匹配对应语法。",
  },
  {
    title: "跳过代码块",
    code: 'class="nohighlight"',
    desc: "完全跳过某个代码块；使用 language-plaintext 则只保留样式而不着色。",
  },
  {
    title: "局部根节点",
    code: "hljs.highlightAll({ root })",
    desc: "传入 ShadowRoot 或任意容器，只处理该范围内的 pre code 元素。",
  },
] as const;

export function QuickStart() {
  const [activeId, setActiveId] = useState<(typeof tabs)[number]["id"]>("cdn");
  const active = tabs.find((tab) => tab.id === activeId) ?? tabs[0];

  function handleTabKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const index = tabs.findIndex((tab) => tab.id === activeId);
    const nextIndex =
      event.key === "ArrowRight"
        ? (index + 1) % tabs.length
        : (index - 1 + tabs.length) % tabs.length;
    const next = tabs[nextIndex];
    if (!next) return;
    setActiveId(next.id);
    const button = event.currentTarget.querySelector<HTMLButtonElement>(`#tab-${next.id}`);
    button?.focus();
  }

  return (
    <section id="start" className="section start-section">
      <div className="wrap">
        <div className="start-head">
          <SectionHeading
            index="05"
            kicker="Quick Start"
            title={
              <>
                三步，把颜色
                <span className="title-accent">带进页面。</span>
              </>
            }
            desc="不需要复杂的初始化，也不用学习新的模板语法。挑一种最顺手的方式，把 highlight.js 放进你的项目。"
          />
          <div className="install-pill reveal" data-reveal>
            <span className="install-prompt" aria-hidden="true">
              $
            </span>
            <code>pnpm add highlight.js</code>
            <CopyButton text="pnpm add highlight.js" iconOnly label="复制安装命令" />
          </div>
        </div>

        <div className="start-panel reveal" data-reveal>
          <div className="start-tabs" role="tablist" aria-label="接入方式" onKeyDown={handleTabKey}>
            {tabs.map((tab, index) => (
              <button
                key={tab.id}
                id={`tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={tab.id === activeId}
                aria-controls="start-tabpanel"
                tabIndex={tab.id === activeId ? 0 : -1}
                className={`start-tab ${tab.id === activeId ? "is-active" : ""}`}
                onClick={() => setActiveId(tab.id)}
              >
                <span className="start-tab-index">{String(index + 1).padStart(2, "0")}</span>
                {tab.label}
              </button>
            ))}
          </div>

          <div
            className="start-body"
            id="start-tabpanel"
            role="tabpanel"
            aria-labelledby={`tab-${active.id}`}
          >
            <div className="start-info">
              <span className="start-info-kicker">{active.filename}</span>
              <h3 className="start-info-title">{active.label}</h3>
              <p className="start-info-lead">{active.lead}</p>
              <p className="start-info-note">{active.note}</p>
            </div>
            <CodePanel code={active.code} language={active.language} title={active.filename} />
          </div>
        </div>

        <div className="start-tips">
          {tips.map((tip, index) => (
            <article className="start-tip reveal" data-reveal key={tip.title}>
              <span className="start-tip-index">{String(index + 1).padStart(2, "0")}</span>
              <h4>{tip.title}</h4>
              <p>{tip.desc}</p>
              <code>{tip.code}</code>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

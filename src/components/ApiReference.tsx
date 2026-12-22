import { CodePanel } from "./CodePanel";
import { SectionHeading } from "./SectionHeading";

const apis = [
  {
    name: "highlight",
    signature: "hljs.highlight(code, { language, ignoreIllegals })",
    desc: "已知语言时最快的方式。language 接受语言名称或别名；ignoreIllegals 为 true 时，即使遇到不合语法的片段也会完成高亮。",
    fields: ["value", "language", "relevance", "illegal", "code"],
    code: `const result = hljs.highlight(source, {
  language: "typescript",
  ignoreIllegals: true,
});

console.log(result.value);      // 高亮后的 HTML
console.log(result.relevance);  // 相关度`,
  },
  {
    name: "highlightAuto",
    signature: "hljs.highlightAuto(code, languageSubset?)",
    desc: "自动猜测语言并高亮，返回最匹配的结果与 secondBest。languageSubset 可以传入候选语言数组，把搜索范围缩得更小。",
    fields: ["value", "language", "relevance", "secondBest"],
    code: `const result = hljs.highlightAuto(source, [
  "javascript",
  "typescript",
  "python",
]);

console.log(result.language, result.relevance);`,
  },
  {
    name: "highlightAll",
    signature: "hljs.highlightAll({ root?, cssSelector? })",
    desc: "找出 root 范围内的 pre code 元素并逐个高亮。从 11.13 起，可传入 ShadowRoot、DocumentFragment 或任意容器作为 root。",
    fields: ["options.root", "options.cssSelector", "ShadowRoot"],
    code: `const article = document.querySelector("#article");

hljs.highlightAll({
  root: article,
  cssSelector: "pre code",
});`,
  },
  {
    name: "registerLanguage",
    signature: "hljs.registerLanguage(name, grammar)",
    desc: "把一份语言定义注册到内核。使用 highlight.js/lib/core 时，每种语言注册一次即可，别名会随语法定义一起生效。",
    fields: ["name", "grammar", "aliases"],
    code: `import hljs from "highlight.js/lib/core";
import python from "highlight.js/lib/languages/python";

hljs.registerLanguage("python", python);`,
  },
] as const;

export function ApiReference() {
  return (
    <section id="api" className="section api-section">
      <div className="wrap">
        <SectionHeading
          index="06"
          kicker="API Reference"
          title={
            <>
              核心 API，
              <span className="title-accent">一眼看懂。</span>
            </>
          }
          desc="四个入口覆盖绝大多数场景。每个方法都返回结构清晰的结果对象，不依赖 DOM，也不产生隐式副作用。"
        />

        <div className="api-grid">
          {apis.map((api, index) => (
            <article className="api-card reveal" data-reveal key={api.name}>
              <div className="api-card-top">
                <span className="api-index">{String(index + 1).padStart(2, "0")}</span>
                <code className="api-signature">{api.signature}</code>
              </div>
              <h3 className="api-name">{api.name}()</h3>
              <p className="api-desc">{api.desc}</p>
              <div className="api-fields">
                {api.fields.map((field) => (
                  <code key={field}>{field}</code>
                ))}
              </div>
              <CodePanel
                code={api.code}
                language="javascript"
                title={api.name}
                className="api-code"
              />
            </article>
          ))}
        </div>

        <div className="api-config reveal" data-reveal>
          <div>
            <span className="api-config-title">全局配置</span>
            <p>
              用 <code>hljs.configure()</code>{" "}
              统一设置类名前缀、自动识别范围、跳过规则与默认选择器。
            </p>
          </div>
          <code className="api-config-signature">
            hljs.configure({"{"} classPrefix, languages, noHighlightRe, cssSelector {"}"})
          </code>
        </div>
      </div>
    </section>
  );
}

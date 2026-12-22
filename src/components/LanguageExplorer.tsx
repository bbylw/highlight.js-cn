import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { describeLanguage, getLanguage, languages, popularLanguageIds } from "../data/languages";
import { CodePanel } from "./CodePanel";
import { SectionHeading } from "./SectionHeading";

const tones = ["#ffb454", "#ff6b9a", "#6bd5ff", "#b892ff", "#b8f26d", "#ff8a5b", "#70d6c4"];

const rank = new Map(popularLanguageIds.map((id, index) => [id, index]));

const orderedLanguages = [...languages].sort((a, b) => {
  const aRank = rank.get(a.id);
  const bRank = rank.get(b.id);
  if (aRank !== undefined && bRank !== undefined) return aRank - bRank;
  if (aRank !== undefined) return -1;
  if (bRank !== undefined) return 1;
  return a.name.localeCompare(b.name, "en");
});

function toneFor(id: string): string {
  let total = 0;
  for (const char of id) total += char.codePointAt(0) ?? 0;
  return tones[total % tones.length]!;
}

function usageSnippet(languageId: string, common: boolean): string {
  if (common) {
    return `import hljs from "highlight.js/lib/common";

const html = hljs.highlight(code, {
  language: "${languageId}",
}).value;`;
  }
  return `import hljs from "highlight.js/lib/core";
import grammar
  from "highlight.js/lib/languages/${languageId}";

hljs.registerLanguage("${languageId}", grammar);

const html = hljs.highlight(code, {
  language: "${languageId}",
}).value;`;
}

export function LanguageExplorer() {
  const [selectedId, setSelectedId] = useState("javascript");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "common">("all");

  const selected = getLanguage(selectedId) ?? languages[0]!;
  const commonCount = languages.filter((language) => language.common).length;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orderedLanguages.filter((language) => {
      if (filter === "common" && !language.common) return false;
      if (!q) return true;
      return (
        language.name.toLowerCase().includes(q) ||
        language.id.toLowerCase().includes(q) ||
        language.aliases.some((alias) => alias.toLowerCase().includes(q))
      );
    });
  }, [filter, query]);

  return (
    <section id="languages" className="section languages-section">
      <div className="wrap">
        <SectionHeading
          index="04"
          kicker="Language Atlas"
          title={
            <>
              194 种语言，
              <span className="title-accent">找得到你的那一种。</span>
            </>
          }
          desc="从主流到小众，核心语法定义全部内置。搜索语言名称、别名或 id，点选即可查看调用方式。"
        />

        <div className="lang-layout">
          <div className="lang-explorer reveal" data-reveal>
            <div className="lang-toolbar">
              <div className="lang-search">
                <Search size={16} strokeWidth={2} aria-hidden="true" />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="搜索语言，例如 Rust、rs 或 C++"
                  aria-label="搜索语言"
                  spellCheck={false}
                />
                {query ? (
                  <button type="button" onClick={() => setQuery("")} aria-label="清空搜索">
                    <X size={15} />
                  </button>
                ) : null}
              </div>
              <div className="lang-filters" role="group" aria-label="筛选语言范围">
                <button
                  type="button"
                  className={filter === "all" ? "is-active" : ""}
                  aria-pressed={filter === "all"}
                  onClick={() => setFilter("all")}
                >
                  全部 <span>{languages.length}</span>
                </button>
                <button
                  type="button"
                  className={filter === "common" ? "is-active" : ""}
                  aria-pressed={filter === "common"}
                  onClick={() => setFilter("common")}
                >
                  常用子集 <span>{commonCount}</span>
                </button>
              </div>
            </div>

            <div className="lang-result-line">
              <span>
                显示 <strong>{filtered.length}</strong> / {languages.length} 种语言
              </span>
              <span className="lang-result-hint">按名称或别名实时过滤</span>
            </div>

            {filtered.length > 0 ? (
              <div className="lang-grid" role="listbox" aria-label="语言列表">
                {filtered.map((language) => {
                  const active = language.id === selected.id;
                  return (
                    <button
                      type="button"
                      key={language.id}
                      role="option"
                      aria-selected={active}
                      className={`lang-pill ${active ? "is-active" : ""}`}
                      onClick={() => setSelectedId(language.id)}
                    >
                      <i style={{ background: toneFor(language.id) }} aria-hidden="true" />
                      <span className="lang-pill-copy">
                        <span className="lang-pill-name">{language.name}</span>
                        <span className="lang-pill-id">{language.id}</span>
                      </span>
                      {language.common ? (
                        <span className="lang-pill-dot" title="属于常用子集" />
                      ) : null}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="lang-empty">
                <p>没有找到匹配的语言。</p>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setQuery("");
                    setFilter("all");
                  }}
                >
                  清除筛选
                </button>
              </div>
            )}
          </div>

          <aside
            className="lang-detail reveal"
            data-reveal
            aria-label={`${selected.name} 使用方式`}
          >
            <div className="lang-detail-top">
              <div className="section-eyebrow lang-detail-eyebrow">
                <span className="section-index">LANG</span>
                <span className="section-rule" aria-hidden="true" />
                <span>{selected.id}</span>
              </div>
              <h3 className="lang-detail-name">{selected.name}</h3>
              <div className="lang-detail-tags">
                {selected.common ? (
                  <span className="detail-tag detail-tag-accent">常用子集</span>
                ) : null}
                <span className="detail-tag">核心语法</span>
                <span className="detail-tag detail-tag-mono">id: {selected.id}</span>
              </div>
              <p className="lang-detail-desc">{describeLanguage(selected)}</p>
            </div>

            <div className="lang-alias-block">
              <span className="lang-mini-label">可用名称与别名</span>
              <div className="lang-aliases">
                {selected.aliases.map((alias) => (
                  <code key={alias}>{alias}</code>
                ))}
              </div>
            </div>

            <div className="lang-usage">
              <span className="lang-mini-label">调用示例</span>
              <CodePanel
                code={usageSnippet(selected.id, selected.common)}
                language="javascript"
                title={selected.common ? "common 子集 · 直接调用" : "core 内核 · 按需注册"}
                className="lang-code-panel"
              />
            </div>

            <p className="lang-detail-note">
              {selected.common
                ? "该语言包含在 highlight.js/lib/common 的 36 种常用语言里，无需单独注册。"
                : "该语言已内置在完整包中，使用 core 内核时注册一次即可反复调用。"}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}

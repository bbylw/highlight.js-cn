import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type CSSProperties,
  type UIEvent,
} from "react";
import hljs from "highlight.js/lib/common";
import { Check, ChevronDown, Languages, Search, Sparkles, X } from "lucide-react";
import { codeExamples, defaultExample } from "../data/examples";
import { getLanguage, languages } from "../data/languages";
import { languageLoaders } from "../data/language-loaders.generated";
import { getTheme, themes } from "../data/themes";
import { scopeThemeCss } from "../lib/theme-css";
import { CopyButton } from "./CopyButton";

const AUTO = "auto";
const commonSubset = languages.filter((language) => language.common).map((language) => language.id);

interface PlaygroundProps {
  themeId: string;
  onThemeChange: (id: string) => void;
}

interface HighlightOutcome {
  value: string;
  language: string;
  relevance: number;
  auto: boolean;
}

function escapeText(text: string): string {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function LanguagePicker({ value, onChange }: { value: string; onChange: (next: string) => void }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = () => {
      setOpen(false);
      setQuery("");
    };
    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) close();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
      window.cancelAnimationFrame(frame);
    };
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return languages;
    return languages.filter(
      (language) =>
        language.name.toLowerCase().includes(q) ||
        language.id.toLowerCase().includes(q) ||
        language.aliases.some((alias) => alias.toLowerCase().includes(q)),
    );
  }, [query]);

  const currentLabel = value === AUTO ? "自动识别" : (getLanguage(value)?.name ?? value);

  function select(next: string) {
    onChange(next);
    setOpen(false);
    setQuery("");
  }

  return (
    <div className="lp" ref={rootRef}>
      <button
        type="button"
        className={`lp-trigger ${open ? "is-open" : ""}`}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          if (open) setQuery("");
          setOpen((state) => !state);
        }}
      >
        <Languages size={15} strokeWidth={1.9} aria-hidden="true" />
        <span className="lp-trigger-label">{currentLabel}</span>
        <ChevronDown size={15} strokeWidth={2} className="lp-trigger-icon" aria-hidden="true" />
      </button>

      {open ? (
        <div className="lp-pop" role="dialog" aria-label="选择高亮语言">
          <div className="lp-search">
            <Search size={14} strokeWidth={2} aria-hidden="true" />
            <input
              ref={inputRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="搜索名称、别名或 id"
              aria-label="搜索语言"
              spellCheck={false}
            />
            {query ? (
              <button type="button" aria-label="清空搜索" onClick={() => setQuery("")}>
                <X size={13} />
              </button>
            ) : null}
          </div>

          <div className="lp-list" role="listbox" aria-label="语言列表">
            {!query ? (
              <button
                type="button"
                role="option"
                aria-selected={value === AUTO}
                className={`lp-option lp-option-auto ${value === AUTO ? "is-selected" : ""}`}
                onClick={() => select(AUTO)}
              >
                <span className="lp-option-icon">
                  <Sparkles size={14} />
                </span>
                <span className="lp-option-copy">
                  <strong>自动识别</strong>
                  <small>在 36 种常用语言中自动判断</small>
                </span>
                {value === AUTO ? <Check size={14} className="lp-check" /> : null}
              </button>
            ) : null}

            {filtered.map((language) => (
              <button
                type="button"
                role="option"
                aria-selected={value === language.id}
                className={`lp-option ${value === language.id ? "is-selected" : ""}`}
                key={language.id}
                onClick={() => select(language.id)}
              >
                <span className="lp-option-copy">
                  <strong>{language.name}</strong>
                  <small>
                    {language.id}
                    {language.aliases.length > 1
                      ? ` · ${language.aliases.slice(1, 4).join(", ")}`
                      : ""}
                  </small>
                </span>
                {language.common ? <span className="lp-common">常用</span> : null}
                {value === language.id ? <Check size={14} className="lp-check" /> : null}
              </button>
            ))}

            {filtered.length === 0 ? (
              <p className="lp-empty">没有匹配的语言，换个关键词试试。</p>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function Playground({ themeId, onThemeChange }: PlaygroundProps) {
  const [code, setCode] = useState(defaultExample.code);
  const [language, setLanguage] = useState(defaultExample.language);
  const [filename, setFilename] = useState(defaultExample.filename);
  const [activeExample, setActiveExample] = useState(defaultExample.id);
  const [languageTick, setLanguageTick] = useState(0);
  const codeRef = useRef<HTMLPreElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const theme = getTheme(themeId);

  useEffect(() => {
    const style = document.createElement("style");
    style.id = "playground-theme";
    const scoped = scopeThemeCss(theme.css, ".pg-surface");
    style.textContent = `${scoped}
      .pg-surface .hljs {
        background: transparent !important;
        padding: 0 !important;
        overflow: visible !important;
        display: block;
      }`;
    document.head.appendChild(style);
    return () => style.remove();
  }, [theme]);

  const registeredLanguage = useMemo(() => {
    if (language === AUTO) return undefined;
    // languageTick is a version marker bumped once a grammar is registered.
    return languageTick >= 0 ? hljs.getLanguage(language) : undefined;
  }, [language, languageTick]);
  const isLoadingLanguage = language !== AUTO && !registeredLanguage;

  useEffect(() => {
    if (language === AUTO || hljs.getLanguage(language)) return;
    const loader = languageLoaders[language];
    if (!loader) return;
    let cancelled = false;
    loader()
      .then((module) => {
        if (cancelled) return;
        hljs.registerLanguage(language, module.default);
        setLanguageTick((tick) => tick + 1);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [language]);

  const outcome = useMemo<HighlightOutcome>(() => {
    if (language === AUTO) {
      const result = hljs.highlightAuto(code, commonSubset);
      return {
        value: result.value,
        language: result.language ?? "plaintext",
        relevance: result.relevance,
        auto: true,
      };
    }
    if (!registeredLanguage) {
      return { value: escapeText(code), language, relevance: 0, auto: false };
    }
    try {
      const result = hljs.highlight(code, { language, ignoreIllegals: true });
      return {
        value: result.value,
        language: result.language ?? language,
        relevance: result.relevance,
        auto: false,
      };
    } catch {
      return { value: escapeText(code), language, relevance: 0, auto: false };
    }
  }, [code, language, registeredLanguage]);

  const lines = code.split("\n").length;
  const tokenCount = (outcome.value.match(/<span/g) ?? []).length;

  function pickExample(example: (typeof codeExamples)[number]) {
    setCode(example.code);
    setLanguage(example.language);
    setFilename(example.filename);
    setActiveExample(example.id);
    if (inputRef.current) {
      inputRef.current.scrollTop = 0;
      inputRef.current.scrollLeft = 0;
    }
    if (codeRef.current) {
      codeRef.current.scrollTop = 0;
      codeRef.current.scrollLeft = 0;
    }
  }

  function handleCodeChange(event: ChangeEvent<HTMLTextAreaElement>) {
    setCode(event.target.value);
    if (activeExample) setActiveExample("");
  }

  function handleScroll(event: UIEvent<HTMLTextAreaElement>) {
    const pre = codeRef.current;
    if (!pre) return;
    pre.scrollTop = event.currentTarget.scrollTop;
    pre.scrollLeft = event.currentTarget.scrollLeft;
  }

  const surfaceStyle = {
    background: theme.backgroundImage ?? theme.background,
    color: theme.foreground,
    "--pg-caret": theme.foreground,
  } as CSSProperties;

  return (
    <div className="pg-shell">
      <div className="pg-main">
        <div className="pg-window-bar">
          <div className="window-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="pg-filename">{filename}</span>
          <span className="pg-mode">
            <span className="live-dot" aria-hidden="true" />
            {outcome.auto ? "自动识别" : "实时高亮"}
          </span>
          <span className="pg-theme-label">{theme.label}</span>
        </div>

        <div className="pg-editor" data-light={!theme.dark}>
          <div className="pg-surface" style={surfaceStyle}>
            <pre className="pg-code syntax-scope" ref={codeRef} aria-hidden="true">
              <code className="hljs" dangerouslySetInnerHTML={{ __html: outcome.value }} />
            </pre>
            <textarea
              ref={inputRef}
              className="pg-input"
              value={code}
              onChange={handleCodeChange}
              onScroll={handleScroll}
              aria-label="代码编辑器，输入或粘贴代码即可实时高亮"
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              wrap="off"
            />
          </div>
        </div>

        <div className="pg-status">
          <div className="pg-status-left">
            <span className="pg-status-item pg-status-lang">
              <span className="live-dot" aria-hidden="true" />
              {outcome.auto ? "auto" : "language"}:{" "}
              {isLoadingLanguage ? "加载中…" : outcome.language}
            </span>
            {!isLoadingLanguage ? (
              <span className="pg-status-item pg-status-hide-sm">
                relevance {outcome.relevance}
              </span>
            ) : null}
            <span className="pg-status-item pg-status-hide-sm">{tokenCount} tokens</span>
            <span className="pg-status-item pg-status-hide-sm">
              {lines} 行 · {code.length} 字符
            </span>
          </div>
          <CopyButton
            text={outcome.value}
            label="复制 HTML"
            copiedLabel="已复制 HTML"
            className="pg-copy"
          />
        </div>
      </div>

      <aside className="pg-side">
        <div className="pg-side-section">
          <div className="pg-side-head">
            <span className="pg-side-title">示例代码</span>
            <span className="pg-side-meta">{codeExamples.length} 段</span>
          </div>
          <div className="pg-examples">
            {codeExamples.map((example) => (
              <button
                type="button"
                key={example.id}
                className={`pg-example ${activeExample === example.id ? "is-active" : ""}`}
                onClick={() => pickExample(example)}
              >
                {example.label}
              </button>
            ))}
          </div>
        </div>

        <div className="pg-side-section">
          <div className="pg-side-head">
            <span className="pg-side-title">高亮语言</span>
            <span className="pg-side-meta">
              {language === AUTO ? "36 种常用" : `${languages.length} 种可选`}
            </span>
          </div>
          <LanguagePicker value={language} onChange={setLanguage} />
          <p className="pg-hint">
            {language === AUTO
              ? "自动识别会为 36 种常用语言打分，相近语法可能优先命中。"
              : "明确指定语法后直接解析，可覆盖全部 194 种内置语言。"}
          </p>
        </div>

        <div className="pg-side-section">
          <div className="pg-side-head">
            <span className="pg-side-title">主题外观</span>
            <span className="pg-side-meta">{themes.length} 套精选</span>
          </div>
          <div className="pg-themes">
            {themes.map((item) => (
              <button
                type="button"
                key={item.id}
                className={`pg-theme ${item.id === themeId ? "is-active" : ""}`}
                aria-pressed={item.id === themeId}
                aria-label={`切换主题：${item.label}`}
                onClick={() => onThemeChange(item.id)}
              >
                <span
                  className="pg-theme-preview"
                  style={{ background: item.backgroundImage ?? item.background }}
                >
                  <i style={{ background: item.foreground }} />
                  <i style={{ background: item.foreground }} />
                  <i style={{ background: item.foreground }} />
                </span>
                <span className="pg-theme-name">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}

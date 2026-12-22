import { featuredThemes, themePreviewSnippet } from "../data/themes";
import { highlightSnippet } from "../lib/highlight-lite";
import { SectionHeading } from "./SectionHeading";
import { ThemePreview } from "./ThemePreview";

interface ThemeGalleryProps {
  themeId: string;
  onPick: (id: string) => void;
}

const previewHtml = highlightSnippet(themePreviewSnippet, "javascript");

function accents(css: string, background: string, foreground: string): string[] {
  const colors = Array.from(new Set(css.match(/#[0-9a-fA-F]{6}/g) ?? []));
  const excluded = new Set([background.toLowerCase(), foreground.toLowerCase()]);
  return colors.filter((color) => !excluded.has(color.toLowerCase())).slice(0, 4);
}

export function ThemeGallery({ themeId, onPick }: ThemeGalleryProps) {
  function handlePick(id: string) {
    onPick(id);
    document.getElementById("playground")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section id="themes" className="section themes-section">
      <div className="wrap">
        <div className="themes-head">
          <SectionHeading
            index="03"
            kicker="Theme Gallery"
            title={
              <>
                同一段代码，
                <span className="title-accent">266 种表情。</span>
              </>
            }
            desc="每一套主题都只是普通的 CSS。挑一个顺眼的颜色，点一下，就能带回 Playground 里继续写。"
          />
          <div className="theme-count-card reveal" data-reveal>
            <div className="theme-count-row">
              <span className="theme-count-num">90</span>
              <span className="theme-count-label">套原创主题</span>
            </div>
            <span className="theme-count-plus" aria-hidden="true">
              +
            </span>
            <div className="theme-count-row">
              <span className="theme-count-num">176</span>
              <span className="theme-count-label">套 Base16 配色</span>
            </div>
            <div className="theme-count-total">
              <span>266</span>
              <small>套官方样式表</small>
            </div>
          </div>
        </div>

        <p className="themes-hint reveal" data-reveal>
          点选任意主题，立即在 Playground 中换上它。
        </p>

        <div className="theme-rail">
          {featuredThemes.map((theme) => {
            const active = theme.id === themeId;
            const swatches = accents(theme.css, theme.background, theme.foreground);
            return (
              <button
                type="button"
                key={theme.id}
                className={`theme-card reveal ${active ? "is-active" : ""}`}
                data-reveal
                aria-pressed={active}
                aria-label={`选择主题 ${theme.label} 并在 Playground 中试用`}
                onClick={() => handlePick(theme.id)}
              >
                <div className="theme-card-preview">
                  <ThemePreview theme={theme} html={previewHtml} />
                  <span className="theme-card-badge">{theme.dark ? "深色" : "浅色"}</span>
                </div>
                <div className="theme-card-body">
                  <div className="theme-card-title-row">
                    <div className="theme-card-titles">
                      <span className="theme-card-name">{theme.label}</span>
                      <span className="theme-card-note">{theme.note}</span>
                    </div>
                    <span className="theme-swatches" aria-hidden="true">
                      {swatches.map((color, swatchIndex) => (
                        <i key={`${color}-${swatchIndex}`} style={{ background: color }} />
                      ))}
                    </span>
                  </div>
                  <span className="theme-card-action">
                    {active ? "正在 Playground 使用" : "点击试用"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

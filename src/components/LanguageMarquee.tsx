import { getLanguage } from "../data/languages";

const marqueeIds = [
  "javascript",
  "python",
  "rust",
  "typescript",
  "go",
  "html",
  "css",
  "sql",
  "bash",
  "java",
  "cpp",
  "csharp",
  "ruby",
  "php",
  "swift",
  "kotlin",
  "dart",
  "elixir",
  "haskell",
  "lua",
  "scala",
  "julia",
  "clojure",
  "ocaml",
  "fortran",
  "latex",
  "dockerfile",
  "nginx",
  "wasm",
  "verilog",
  "prolog",
  "ada",
];

const tones = ["#ffb454", "#ff6b9a", "#6bd5ff", "#b892ff", "#b8f26d", "#ff8a5b"];

const items = marqueeIds
  .map((id) => getLanguage(id) ?? (id === "html" ? getLanguage("xml") : undefined))
  .filter((language): language is NonNullable<typeof language> => Boolean(language))
  .map((language, index) => ({ label: language.name, color: tones[index % tones.length] }));

export function LanguageMarquee() {
  return (
    <section className="marquee" aria-label="支持的语言示例">
      <div className="marquee-fade" aria-hidden="true" />
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div className="marquee-group" key={copy} aria-hidden={copy === 1}>
            {items.map((item) => (
              <span className="marquee-item" key={`${copy}-${item.label}`}>
                <i style={{ background: item.color }} aria-hidden="true" />
                {item.label}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

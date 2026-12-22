import { lazy, Suspense, useEffect, useState } from "react";
import { ApiReference } from "./components/ApiReference";
import { Features } from "./components/Features";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { LanguageExplorer } from "./components/LanguageExplorer";
import { LanguageMarquee } from "./components/LanguageMarquee";
import { Nav } from "./components/Nav";
import { QuickStart } from "./components/QuickStart";
import { SectionHeading } from "./components/SectionHeading";
import { ThemeGallery } from "./components/ThemeGallery";
import { defaultTheme, themes } from "./data/themes";

const Playground = lazy(() =>
  import("./components/Playground").then((module) => ({ default: module.Playground })),
);

function PlaygroundFallback() {
  return (
    <div className="pg-shell pg-fallback" aria-label="Playground 正在加载" role="status">
      <div className="pg-main">
        <div className="pg-window-bar">
          <div className="window-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="pg-filename">paint.ts</span>
          <span className="pg-mode">正在加载 194 种语法…</span>
        </div>
        <div className="pg-fallback-lines" aria-hidden="true">
          <span style={{ width: "42%" }} />
          <span style={{ width: "68%" }} />
          <span style={{ width: "54%" }} />
          <span style={{ width: "76%" }} />
          <span style={{ width: "48%" }} />
          <span style={{ width: "62%" }} />
          <span style={{ width: "36%" }} />
        </div>
      </div>
      <aside className="pg-side pg-fallback-side" aria-hidden="true">
        <span style={{ width: "38%" }} />
        <span style={{ width: "86%" }} />
        <span style={{ width: "72%" }} />
        <span style={{ width: "90%" }} />
        <span style={{ width: "64%" }} />
      </aside>
    </div>
  );
}

function initialThemeId(): string {
  try {
    const saved = window.localStorage.getItem("hjs-theme");
    if (saved && themes.some((theme) => theme.id === saved)) return saved;
  } catch {
    // Ignore storage access failures in private or restricted contexts.
  }
  return defaultTheme.id;
}

export function App() {
  const [themeId, setThemeId] = useState(initialThemeId);

  useEffect(() => {
    try {
      window.localStorage.setItem("hjs-theme", themeId);
    } catch {
      // Storage is optional; the selected theme still applies for this visit.
    }
  }, [themeId]);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (elements.length === 0) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
    );

    const scan = () => {
      document
        .querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)")
        .forEach((element) => observer.observe(element));
    };

    scan();
    const mutation = new MutationObserver(scan);
    mutation.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutation.disconnect();
    };
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">
        跳到主要内容
      </a>
      <div className="site-bg" aria-hidden="true" />
      <Nav />
      <main id="main">
        <Hero />
        <LanguageMarquee />
        <Features />

        <section id="playground" className="section playground-section">
          <div className="wrap">
            <SectionHeading
              index="02"
              kicker="Live Playground"
              title={
                <>
                  把一段代码，
                  <span className="title-accent">交给颜色。</span>
                </>
              }
              desc="敲下第一个字符，颜色就会跟上。换语言、换主题、换一段示例，全部在浏览器里实时完成。"
            />
            <Suspense fallback={<PlaygroundFallback />}>
              <Playground themeId={themeId} onThemeChange={setThemeId} />
            </Suspense>
          </div>
        </section>

        <ThemeGallery themeId={themeId} onPick={setThemeId} />
        <LanguageExplorer />
        <QuickStart />
        <ApiReference />
      </main>
      <Footer />
    </>
  );
}

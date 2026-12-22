import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { id: "features", label: "特性" },
  { id: "playground", label: "Playground" },
  { id: "themes", label: "主题" },
  { id: "languages", label: "语言" },
  { id: "start", label: "快速开始" },
  { id: "api", label: "API" },
] as const;

const sectionIds = links.map((link) => link.id);

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${open ? "menu-open" : ""}`}>
      <div className="wrap nav-inner">
        <a
          href="#top"
          className="brand"
          aria-label="Highlight.js 首页"
          onClick={() => setOpen(false)}
        >
          <img src="/favicon.svg" alt="" width={30} height={30} className="brand-mark" />
          <span className="brand-word">
            highlight<span className="brand-dot">.</span>js
          </span>
          <span className="brand-ver">v11.13.0</span>
        </a>

        <nav className="nav-links" aria-label="主导航">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={active === link.id ? "is-active" : ""}
              aria-current={active === link.id ? "location" : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            href="https://github.com/highlightjs/highlight.js"
            className="nav-github"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a href="#playground" className="btn btn-primary btn-sm nav-cta">
            立即体验
          </a>
          <button
            type="button"
            className="nav-toggle"
            aria-label={open ? "关闭菜单" : "打开菜单"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-menu" className="mobile-menu">
          <nav className="wrap mobile-menu-nav" aria-label="移动端导航">
            {links.map((link, index) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={active === link.id ? "is-active" : ""}
                onClick={() => setOpen(false)}
              >
                <span className="mobile-menu-index">{String(index + 1).padStart(2, "0")}</span>
                {link.label}
              </a>
            ))}
            <a
              href="https://github.com/highlightjs/highlight.js"
              target="_blank"
              rel="noreferrer"
              className="mobile-menu-github"
              onClick={() => setOpen(false)}
            >
              GitHub
            </a>
            <a
              href="#playground"
              className="btn btn-primary mobile-menu-cta"
              onClick={() => setOpen(false)}
            >
              打开 Playground
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

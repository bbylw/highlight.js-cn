import { CopyButton } from "./CopyButton";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-cta reveal" data-reveal>
          <div className="footer-cta-aura" aria-hidden="true" />
          <div className="footer-cta-copy">
            <span className="footer-eyebrow">READY WHEN YOU ARE</span>
            <h2 className="footer-cta-title">
              让下一段代码，
              <br />
              <span className="title-accent">更好读一点。</span>
            </h2>
            <p className="footer-cta-desc">零依赖、双端通用，几分钟就能接入你的页面。</p>
            <div className="footer-cta-actions">
              <a href="#playground" className="btn btn-primary">
                打开 Playground
              </a>
              <a
                href="https://highlightjs.readthedocs.io/"
                className="btn btn-secondary"
                target="_blank"
                rel="noreferrer"
              >
                阅读官方文档
              </a>
            </div>
          </div>

          <div className="footer-install">
            <span className="footer-install-label">安装命令</span>
            <div className="footer-command">
              <span className="footer-command-prompt" aria-hidden="true">
                $
              </span>
              <code>pnpm add highlight.js</code>
              <CopyButton text="pnpm add highlight.js" iconOnly label="复制安装命令" />
            </div>
            <div className="footer-install-meta">
              <span>v11.13.0</span>
              <span>BSD-3-Clause</span>
              <span>0 依赖</span>
            </div>
          </div>
        </div>

        <div className="footer-main">
          <div className="footer-brand">
            <a href="#top" className="brand" aria-label="返回页面顶部">
              <img src="/favicon.svg" alt="" width={30} height={30} className="brand-mark" />
              <span className="brand-word">
                highlight<span className="brand-dot">.</span>js
              </span>
            </a>
            <p>
              零依赖的 JavaScript 语法高亮库。
              <br />
              194 种语言，266 套主题，让每一行代码都清晰可读。
            </p>
          </div>

          <div className="footer-cols">
            <div className="footer-col">
              <span className="footer-col-title">页面</span>
              <a href="#features">特性</a>
              <a href="#playground">Playground</a>
              <a href="#themes">主题</a>
              <a href="#languages">语言</a>
            </div>
            <div className="footer-col">
              <span className="footer-col-title">文档</span>
              <a href="#start">快速开始</a>
              <a href="#api">API 参考</a>
              <a
                href="https://highlightjs.readthedocs.io/en/latest/api.html"
                target="_blank"
                rel="noreferrer"
              >
                官方 API 文档
              </a>
              <a href="https://highlightjs.readthedocs.io/" target="_blank" rel="noreferrer">
                完整指南
              </a>
            </div>
            <div className="footer-col">
              <span className="footer-col-title">项目</span>
              <a
                href="https://github.com/highlightjs/highlight.js"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
              <a href="https://www.npmjs.com/package/highlight.js" target="_blank" rel="noreferrer">
                npm
              </a>
              <a
                href="https://www.jsdelivr.com/package/gh/highlightjs/cdn-release"
                target="_blank"
                rel="noreferrer"
              >
                CDN
              </a>
              <a
                href="https://github.com/highlightjs/highlight.js/blob/main/LICENSE"
                target="_blank"
                rel="noreferrer"
              >
                BSD-3-Clause
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Highlight.js · BSD-3-Clause License</span>
          <span className="footer-bottom-note">让代码一目了然。</span>
        </div>
      </div>
    </footer>
  );
}

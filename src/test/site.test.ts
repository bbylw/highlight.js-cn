import { describe, expect, it } from "vite-plus/test";
import { codeExamples, defaultExample, heroSnippet } from "../data/examples";
import { languageLoaders } from "../data/language-loaders.generated";
import {
  describeLanguage,
  getLanguage,
  languageBlurbs,
  languages,
  popularLanguageIds,
} from "../data/languages";
import { defaultTheme, featuredThemes, getTheme, themes } from "../data/themes";
import { escapeHtml, highlightSnippet } from "../lib/highlight-lite";
import { scopeThemeCss } from "../lib/theme-css";

describe("语言目录", () => {
  it("收录 194 种内置语言，其中 36 种属于常用子集", () => {
    expect(languages).toHaveLength(194);
    expect(languages.filter((language) => language.common)).toHaveLength(36);
    expect(new Set(languages.map((language) => language.id)).size).toBe(194);
  });

  it("每条语言记录都包含 id、名称与别名", () => {
    for (const language of languages) {
      expect(language.id).toBeTruthy();
      expect(language.name).toBeTruthy();
      expect(language.aliases.length).toBeGreaterThan(0);
      expect(language.aliases[0]).toBe(language.id);
    }
  });

  it("每套语言都有按需加载函数", () => {
    const ids = languages.map((language) => language.id).sort();
    expect(Object.keys(languageLoaders).sort()).toEqual(ids);
    expect(Object.values(languageLoaders).every((loader) => typeof loader === "function")).toBe(
      true,
    );
  });

  it("热门语言与简介数据齐全", () => {
    expect(popularLanguageIds).toHaveLength(20);
    for (const id of popularLanguageIds) {
      expect(getLanguage(id)).toBeDefined();
    }
    for (const id of Object.keys(languageBlurbs)) {
      expect(getLanguage(id)).toBeDefined();
    }
    expect(describeLanguage(getLanguage("rust")!)).toBe(languageBlurbs.rust);
    expect(describeLanguage(getLanguage("ada")!).length).toBeGreaterThan(8);
  });
});

describe("主题与示例", () => {
  it("提供 12 套可用主题与 9 套精选主题", () => {
    expect(themes).toHaveLength(12);
    expect(featuredThemes).toHaveLength(9);
    expect(new Set(themes.map((theme) => theme.id)).size).toBe(12);
    expect(defaultTheme.id).toBe("github-dark");
    expect(getTheme("not-a-theme").id).toBe(defaultTheme.id);
  });

  it("每套主题样式与配色完整", () => {
    for (const theme of themes) {
      expect(theme.label).toBeTruthy();
      expect(theme.background).toMatch(/^(#[0-9a-f]{3,8}|rgba?\()/i);
      expect(theme.foreground).toMatch(/^(#[0-9a-f]{3,8}|rgba?\()/i);
      expect(theme.note).toBeTruthy();
    }
    expect(themes.filter((theme) => theme.dark).length).toBeGreaterThan(6);
  });

  it("九段示例代码均落在常用语言子集内", () => {
    expect(codeExamples).toHaveLength(9);
    expect(defaultExample.id).toBe("typescript");
    expect(defaultExample.filename).toBe("paint.ts");
    expect(new Set(codeExamples.map((example) => example.id)).size).toBe(9);
    for (const example of codeExamples) {
      expect(getLanguage(example.language)?.common).toBe(true);
      expect(example.code.length).toBeGreaterThan(80);
      expect(example.filename).toMatch(/\./);
    }
    expect(heroSnippet).toContain("highlight.js");
  });
});

describe("高亮与主题作用域", () => {
  it("高亮 TypeScript 并保留转义", () => {
    const html = highlightSnippet('const label = "<b>hi</b>";', "typescript");
    expect(html).toContain("hljs-keyword");
    expect(html).toContain("&lt;b&gt;hi&lt;/b&gt;");
    expect(html).not.toContain("<b>hi</b>");
  });

  it("未知语言回退为纯文本转义", () => {
    expect(highlightSnippet("<span>plain</span>", "unknown-language")).toBe(
      "&lt;span&gt;plain&lt;/span&gt;",
    );
    expect(escapeHtml('a & b < c > d "e"')).toBe('a &amp; b &lt; c &gt; d "e"');
  });

  it("主题 CSS 只作用在指定前缀内", () => {
    const scoped = scopeThemeCss(
      "/* comment */\n.hljs-comment, .hljs-quote { color: #888; }\n.hljs-keyword { font-weight: bold; }",
      ".surface",
    );
    expect(scoped).not.toContain("/* comment */");
    expect(scoped).not.toContain("/*");
    expect(scoped).toContain(".surface .hljs-comment, .surface .hljs-quote { color: #888; }");
    expect(scoped).toContain(".surface .hljs-keyword { font-weight: bold; }");
  });
});

import githubDarkCss from "highlight.js/styles/github-dark.css?raw";
import atomOneDarkCss from "highlight.js/styles/atom-one-dark.css?raw";
import tokyoNightDarkCss from "highlight.js/styles/tokyo-night-dark.css?raw";
import rosePineMoonCss from "highlight.js/styles/rose-pine-moon.css?raw";
import monokaiSublimeCss from "highlight.js/styles/monokai-sublime.css?raw";
import nordCss from "highlight.js/styles/nord.css?raw";
import pandaSyntaxDarkCss from "highlight.js/styles/panda-syntax-dark.css?raw";
import nightOwlCss from "highlight.js/styles/night-owl.css?raw";
import vs2015Css from "highlight.js/styles/vs2015.css?raw";
import githubCss from "highlight.js/styles/github.css?raw";
import atomOneLightCss from "highlight.js/styles/atom-one-light.css?raw";
import gradientDarkCss from "highlight.js/styles/gradient-dark.css?raw";

export interface Theme {
  id: string;
  label: string;
  css: string;
  background: string;
  backgroundImage?: string;
  foreground: string;
  dark: boolean;
  featured: boolean;
  note: string;
}

export const themes: Theme[] = [
  {
    id: "github-dark",
    label: "GitHub Dark",
    css: githubDarkCss,
    background: "#0d1117",
    foreground: "#c9d1d9",
    dark: true,
    featured: true,
    note: "克制、熟悉，像每天打开的工作台",
  },
  {
    id: "tokyo-night-dark",
    label: "Tokyo Night",
    css: tokyoNightDarkCss,
    background: "#1a1b26",
    foreground: "#9aa5ce",
    dark: true,
    featured: true,
    note: "霓虹与夜色之间的冷调紫蓝",
  },
  {
    id: "rose-pine-moon",
    label: "Rosé Pine Moon",
    css: rosePineMoonCss,
    background: "#232136",
    foreground: "#e0def4",
    dark: true,
    featured: true,
    note: "柔和暮色，低饱和的浪漫",
  },
  {
    id: "atom-one-dark",
    label: "Atom One Dark",
    css: atomOneDarkCss,
    background: "#282c34",
    foreground: "#abb2bf",
    dark: true,
    featured: true,
    note: "一代经典，均衡而耐看",
  },
  {
    id: "monokai-sublime",
    label: "Monokai Sublime",
    css: monokaiSublimeCss,
    background: "#23241f",
    foreground: "#f8f8f2",
    dark: true,
    featured: true,
    note: "高饱和、强对比的编辑器记忆",
  },
  {
    id: "nord",
    label: "Nord",
    css: nordCss,
    background: "#2e3440",
    foreground: "#d8dee9",
    dark: true,
    featured: true,
    note: "北境极光般的安静蓝灰",
  },
  {
    id: "github",
    label: "GitHub",
    css: githubCss,
    background: "#ffffff",
    foreground: "#24292e",
    dark: false,
    featured: true,
    note: "白纸黑字，适合长时间阅读",
  },
  {
    id: "atom-one-light",
    label: "Atom One Light",
    css: atomOneLightCss,
    background: "#fafafa",
    foreground: "#383a42",
    dark: false,
    featured: true,
    note: "明亮通透，彩色而不过分",
  },
  {
    id: "gradient-dark",
    label: "Gradient Dark",
    css: gradientDarkCss,
    background: "#652487",
    backgroundImage: "linear-gradient(160deg, #652487 0%, #443ac3 35%, #0174b7 68%, #04998e 100%)",
    foreground: "#e7e4eb",
    dark: true,
    featured: true,
    note: "紫蓝渐变，一张会流动的底片",
  },
  {
    id: "panda-syntax-dark",
    label: "Panda Syntax",
    css: pandaSyntaxDarkCss,
    background: "#2a2c2d",
    foreground: "#e6e6e6",
    dark: true,
    featured: false,
    note: "俏皮粉彩，轻松而有辨识度",
  },
  {
    id: "night-owl",
    label: "Night Owl",
    css: nightOwlCss,
    background: "#011627",
    foreground: "#d6deeb",
    dark: true,
    featured: false,
    note: "深海蓝底，为深夜写码而生",
  },
  {
    id: "vs2015",
    label: "VS 2015",
    css: vs2015Css,
    background: "#1e1e1e",
    foreground: "#dcdcdc",
    dark: true,
    featured: false,
    note: "经典深灰，蓝黄分明",
  },
];

export const defaultTheme = themes[0]!;
export const featuredThemes = themes.filter((theme) => theme.featured);

export function getTheme(id: string): Theme {
  return themes.find((theme) => theme.id === id) ?? defaultTheme;
}

export const themePreviewSnippet = `import { palette } from "./colors.js";

export function paint(code, language = "javascript") {
  // 把语法染成恰到好处的颜色
  const tokens = highlight(code, { language });
  return tokens.map((token) => palette[token.type] ?? token.text);
}`;

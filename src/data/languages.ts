import rawLanguages from "./languages.generated.json";

export interface LanguageInfo {
  id: string;
  name: string;
  aliases: string[];
  common: boolean;
}

export const languages = rawLanguages as LanguageInfo[];

export const popularLanguageIds = [
  "javascript",
  "typescript",
  "python",
  "rust",
  "go",
  "xml",
  "css",
  "java",
  "cpp",
  "csharp",
  "bash",
  "sql",
  "json",
  "yaml",
  "swift",
  "kotlin",
  "php",
  "ruby",
  "lua",
  "markdown",
];

export const popularLanguages = popularLanguageIds
  .map((id) => languages.find((language) => language.id === id))
  .filter((language): language is LanguageInfo => Boolean(language));

export const languageBlurbs: Record<string, string> = {
  javascript: "Web 的原生语言，覆盖浏览器、Node.js 与海量工具链。",
  typescript: "给 JavaScript 加上类型系统，适合大型前端与全栈项目。",
  python: "语法简洁、生态庞大，常用于数据科学、自动化与后端服务。",
  rust: "兼顾性能与内存安全，适合系统编程、命令行工具与 WebAssembly。",
  go: "编译迅速、并发模型清晰，云原生与基础设施领域的主力语言。",
  xml: "同时覆盖 HTML、SVG、XML 等标记语言，是 Web 页面的骨架。",
  css: "从基础选择器到现代颜色函数与级联层，样式语法一网打尽。",
  java: "成熟稳定的面向对象语言，广泛用于企业级服务与 Android。",
  cpp: "在 C 之上加入面向对象与泛型，适合高性能与系统级开发。",
  csharp: "现代、类型安全的通用语言，横跨游戏、桌面与云端应用。",
  bash: "Unix 与 Linux 的命令行语言，脚本自动化的通用选择。",
  sql: "查询与操作关系型数据库的标准语言，数据分析的日常工具。",
  json: "轻量的数据交换格式，也是配置文件与 API 的通用载体。",
  yaml: "强调可读性的配置语言，常见于 CI、容器与基础设施编排。",
  swift: "Apple 平台的主力语言，安全、快速且表达力强。",
  kotlin: "可与 Java 互操作的现代语言，Android 开发的首选之一。",
  php: "服务端 Web 开发的经典语言，拥有成熟的社区与框架生态。",
  ruby: "以开发者体验为中心的动态语言，优雅而富有表达力。",
  lua: "轻量嵌入式脚本语言，常用于游戏、网关与扩展系统。",
  markdown: "用简洁纯文本书写文档，是 README 与技术写作的通用格式。",
};

export function getLanguage(id: string): LanguageInfo | undefined {
  return languages.find((language) => language.id === id);
}

export function describeLanguage(language: LanguageInfo): string {
  return (
    languageBlurbs[language.id] ??
    (language.common
      ? "常用语言子集成员，内置语法定义可直接调用，无需额外安装。"
      : "完整的核心语法定义，可通过语言 id 或别名直接注册并高亮。")
  );
}

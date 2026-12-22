# Highlight.js 交互式网站

[Highlight.js](https://github.com/highlightjs/highlight.js) 是零依赖的 JavaScript 语法高亮库，内置 194 种语言与 266 套 CSS 主题，可在浏览器、Node.js 与 Web Worker 中运行。这个项目把它的能力放进一个可以亲手摆弄的界面：输入代码即时看到颜色变化，切换语言与主题，再沿着文档与 API 快速接入自己的项目。

站点地址：[https://highlightjs.ndjp.net](https://highlightjs.ndjp.net)

## 特色

- **实时 Playground**：透明输入层叠加真实高亮结果，支持全部 194 种语言与 36 种常用语言自动识别；非 common 语言按需加载，首屏保持轻量。
- **主题画廊**：12 套精选高亮主题，预览放在 Shadow DOM 中隔离，选择后立即写入 Playground 并记住偏好。
- **语言探索器**：按名称、别名或 id 搜索全部语言，展示别名、状态与调用方式。
- **快速开始与 API 参考**：CDN、按需引入、Common 子集与 Node.js 四种接入方式，覆盖 `highlight()`、`highlightAuto()`、`highlightAll()`、`registerLanguage()` 与全局配置。
- **自托管字体子集**：根据页面实际用字生成 Noto Serif SC、Space Grotesk 与 JetBrains Mono 的 Unicode 切片，避免请求外部字体服务。

## 技术栈

- [Vite+](https://vite.plus/) 1.11.1 与 pnpm 12.30.1
- React 19、TypeScript 7、Tailwind CSS 4
- highlight.js 11.13.0
- lucide-react 图标与 Fontsource 可变字体

## 开发

需要 Node.js 22 或更新版本。

```bash
pnpm install
pnpm dev        # 启动开发服务器
pnpm check      # 格式、Lint 与类型检查
pnpm test       # 运行单元测试
pnpm build      # 生成字体子集、类型检查并构建到 dist
pnpm preview    # 预览生产构建
```

更新 highlight.js 版本后，可重新生成语言清单与加载映射：

```bash
node scripts/generate-data.mjs
```

## 目录

```text
scripts/
  generate-data.mjs          生成语言清单与按需加载映射
  generate-fonts.mjs         扫描页面用字并生成字体子集
src/
  components/                页面分区、Playground 与通用组件
  data/                      语言、主题、示例代码
  lib/                       精简高亮器与主题作用域工具
  test/                      数据与工具测试
  index.css                  设计变量、布局与响应式样式
public/                      图标、社交分享图、站点清单与域名配置
```

## 部署

推送到 `main` 分支后，GitHub Actions 会自动执行检查、测试与构建，并发布到 GitHub Pages。自定义域名通过 `public/CNAME` 指定为 `highlightjs.ndjp.net`。

## 许可

Highlight.js 及其语法、主题样式遵循 BSD-3-Clause 许可，见 [LICENSE](LICENSE)。站点内的中文说明、界面设计与示例代码为项目自有内容。

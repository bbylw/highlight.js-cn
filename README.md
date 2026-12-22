# Highlight.js

[![latest version](https://badgen.net/npm/v/highlight.js?label=latest)](https://www.npmjs.com/package/highlight.js)
[![license](https://badgen.net/github/license/highlightjs/highlight.js?color=cyan)](https://github.com/highlightjs/highlight.js/blob/main/LICENSE)
[![install size](https://badgen.net/packagephobia/install/highlight.js?label=npm+install)](https://packagephobia.now.sh/result?p=highlight.js)
![minified](https://img.shields.io/github/size/highlightjs/cdn-release/build/highlight.min.js?label=minified)
[![NPM downloads weekly](https://badgen.net/npm/dw/highlight.js?label=npm+downloads&color=purple)](https://www.npmjs.com/package/highlight.js)
[![jsDelivr CDN downloads](https://badgen.net/jsdelivr/hits/gh/highlightjs/cdn-release?label=jsDelivr+CDN&color=purple)](https://www.jsdelivr.com/package/gh/highlightjs/cdn-release)

[![ci status](https://badgen.net/github/checks/highlightjs/highlight.js/main?label=build)](https://github.com/highlightjs/highlight.js/actions/workflows/tests.js.yml)
[![CodeQL](https://github.com/highlightjs/highlight.js/workflows/CodeQL/badge.svg)](https://github.com/highlightjs/highlight.js/actions/workflows/github-code-scanning/codeql)
[![vulnerabilities](https://badgen.net/snyk/highlightjs/highlight.js)](https://snyk.io/test/github/highlightjs/highlight.js?targetFile=package.json)

[![discord](https://badgen.net/badge/icon/discord?icon=discord&label&color=pink)](https://discord.gg/M24EbU7ja9)
[![open issues](https://badgen.net/github/open-issues/highlightjs/highlight.js?label=issues)](https://github.com/highlightjs/highlight.js/issues)
[![help welcome issues](https://badgen.net/github/label-issues/highlightjs/highlight.js/help%20welcome/open)](https://github.com/highlightjs/highlight.js/issues?q=is%3Aopen+is%3Aissue+label%3A%22help+welcome%22)
[![good first issue](https://badgen.net/github/label-issues/highlightjs/highlight.js/good%20first%20issue/open)](https://github.com/highlightjs/highlight.js/issues?q=is%3Aopen+is%3Aissue+label%3A%22good+first+issue%22)

Highlight.js 是一个用 JavaScript 编写的语法高亮库。它既可在浏览器中运行，也可在服务端运行；几乎支持任何标记语言，不依赖其他框架，并具备自动语言检测能力。

**目录**

- [基本用法](#基本用法)
  - [在浏览器中使用](#在浏览器中使用)
    - [纯文本代码块](#纯文本代码块)
    - [忽略代码块](#忽略代码块)
  - [在服务端使用 Node.js](#在服务端使用-nodejs)
- [支持的语言](#支持的语言)
- [自定义用法](#自定义用法)
  - [使用自定义 HTML](#使用自定义-html)
  - [使用 Web Worker](#使用-web-worker)
- [导入库](#导入库)
  - [Node.js CommonJS 模块与 `require`](#nodejs-commonjs-模块与-require)
  - [Node.js ES6 模块与 `import`](#nodejs-es6-模块与-import)
  - [浏览器中的 ES6 模块](#浏览器中的-es6-模块)
- [获取库](#获取库)
  - [通过 CDN 获取](#通过-cdn-获取)
    - [cdnjs（链接）](#cdnjs链接)
    - [jsdelivr（链接）](#jsdelivr链接)
    - [unpkg（链接）](#unpkg链接)
  - [下载预构建的 CDN 资源](#下载预构建的-cdn-资源)
  - [从官网下载](#从官网下载)
  - [通过 NPM 包安装](#通过-npm-包安装)
  - [从源码构建](#从源码构建)
- [环境要求](#环境要求)
- [许可](#许可)
- [链接](#链接)

---

#### 升级到版本 11

一如既往，主版本发布总会包含可能需要用户采取行动的破坏性变更。请阅读 [VERSION_11_UPGRADE.md](https://github.com/highlightjs/highlight.js/blob/main/VERSION_11_UPGRADE.md)，了解破坏性变更的详细摘要以及你可能需要采取的措施。

#### 旧版本支持

长期支持信息请参阅 [SECURITY.md](https://github.com/highlightjs/highlight.js/blob/main/SECURITY.md)。

---

## 基本用法

### 在浏览器中使用

在网页中使用 highlight.js 的最低配置是：引入该库和任意一个主题，然后调用 [`highlightAll`][1]：

```html
<link rel="stylesheet" href="/path/to/styles/default.min.css" />
<script src="/path/to/highlight.min.js"></script>
<script>
  hljs.highlightAll();
</script>
```

这会查找并高亮 `<pre><code>` 标签中的代码，并尝试自动检测语言。如果自动检测不适合你的场景，或者你更希望显式指定语言，可以通过 `class` 属性手动指定：

```html
<pre><code class="language-html">...</code></pre>
```

#### 纯文本代码块

如果只想应用 Highlight.js 的样式而不实际高亮代码，请使用 `plaintext` 语言：

```html
<pre><code class="language-plaintext">...</code></pre>
```

#### 忽略代码块

若要完全跳过某个代码块的高亮，请使用 `nohighlight` 类：

```html
<pre><code class="nohighlight">...</code></pre>
```

### 在服务端使用 Node.js

自动检测语言并高亮一段代码的最低配置如下：

```js
// load the library and ALL languages
hljs = require("highlight.js");
html = hljs.highlightAuto("<h1>Hello World!</h1>").value;
```

若只想加载常用语言的“common”子集：

```js
hljs = require("highlight.js/lib/common");
```

若要高亮指定语言的代码，请使用 `highlight`：

```js
html = hljs.highlight("<h1>Hello World!</h1>", { language: "xml" }).value;
```

关于 `require` 与 `import` 用法的更多示例，请参阅[导入库](#导入库)。有关 `highlight` 或 `highlightAuto` 返回结果对象的更多信息，请参阅 [API 文档](https://highlightjs.readthedocs.io/en/latest/api.html)。

## 支持的语言

Highlight.js 核心库支持 180 多种语言。此外还有第三方语言定义，可支持更多语言。完整列表见 [SUPPORTED_LANGUAGES.md][9]。

## 自定义用法

如果需要更精细地控制 Highlight.js 的初始化，可以使用 [`highlightElement`][3] 和 [`configure`][4] 函数。这样可以更好地控制要*高亮什么*以及*何时高亮*。

例如，下面这段代码大致等价于调用 [`highlightAll`][1]，但改为手动完成工作：

```js
document.addEventListener("DOMContentLoaded", (event) => {
  document.querySelectorAll("pre code").forEach((el) => {
    hljs.highlightElement(el);
  });
});
```

各项配置选项请参阅 [`configure`][4] 的文档。

### 使用自定义 HTML

强烈建议用 `<pre><code>` 包裹代码块。这种写法语义清晰，开箱即用，无需额外调整。也可以使用其他 HTML 元素或元素组合，但可能需要特别注意保留换行。

假设代码块使用 `div` 作为标记：

```html
<div class="code">...</div>
```

可以这样手动高亮这些代码块：

```js
// first, find all the div.code blocks
document.querySelectorAll("div.code").forEach((el) => {
  // then highlight each
  hljs.highlightElement(el);
});
```

如果不使用 `pre` 这类保留换行的标签，就需要额外的 CSS 来保留换行。也可以[通过插件预处理和后处理换行][brPlugin]，但我们推荐使用 CSS。

[brPlugin]: https://github.com/highlightjs/highlight.js/issues/2559

使用 CSS 保留 `div` 内的换行：

```css
div.code {
  white-space: pre;
}
```

### 使用 Web Worker

可以在 Web Worker 中运行高亮，以免处理超大代码块时冻结浏览器窗口。

在主脚本中：

```js
addEventListener("load", () => {
  const code = document.querySelector("#code");
  const worker = new Worker("worker.js");
  worker.onmessage = (event) => {
    code.innerHTML = event.data;
  };
  worker.postMessage(code.textContent);
});
```

在 worker.js 中：

```js
onmessage = (event) => {
  importScripts("<path>/highlight.min.js");
  const result = self.hljs.highlightAuto(event.data);
  postMessage(result.value);
};
```

## 导入库

首先，你很可能需要通过 `npm` 或 `yarn` 安装该库——见[获取库](#获取库)。

### Node.js CommonJS 模块与 `require`

引入顶层库会加载所有语言：

```js
// require the highlight.js library, including all languages
const hljs = require("./highlight.js");
const highlightedCode = hljs.highlightAuto("<span>Hello World!</span>").value;
```

如需更小的体积，可加载常用语言子集（与默认浏览器构建使用的语言集合相同）：

```js
const hljs = require("highlight.js/lib/common");
```

如需最小体积，只加载所需的语言：

```js
const hljs = require("highlight.js/lib/core");
hljs.registerLanguage("xml", require("highlight.js/lib/languages/xml"));

const highlightedCode = hljs.highlight("<span>Hello World!</span>", { language: "xml" }).value;
```

### Node.js ES6 模块与 `import`

默认导入会注册所有语言：

```js
import hljs from "highlight.js";
```

更高效的做法是只导入库本身，再注册需要的语言：

```js
import hljs from "highlight.js/lib/core";
import javascript from "highlight.js/lib/languages/javascript";
hljs.registerLanguage("javascript", javascript);
```

如果构建工具会处理 CSS 导入，也可以直接将主题作为模块导入：

```js
import hljs from "highlight.js";
import "highlight.js/styles/github.css";
```

### 浏览器中的 ES6 模块

_注意：目前需要安装 `@highlightjs/cdn-assets` 包，而不是 `highlight.js`。见[下载预构建的 CDN 资源](#下载预构建的-cdn-资源)_

若只想导入库并注册所需语言：

```js
import hljs from "./assets/js/@highlightjs/cdn-assets/es/core.js";
import javascript from "./assets/js/@highlightjs/cdn-assets/es/languages/javascript.min.js";

hljs.registerLanguage("javascript", javascript);
```

若要导入库并注册所有语言：

```js
import hljs from "./assets/js/@highlightjs/cdn-assets/es/highlight.js";
```

_注意：这些文件的路径取决于你在项目或网站中安装或复制它们的位置。上面的路径仅作示例。_

也可以使用 [`importmap`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/script/type/importmap)，以类似 Node 的方式导入：

```html
<script type="importmap">
  {
    "imports": {
      "@highlightjs": "./assets/js/@highlightjs/cdn-assets/es/"
    }
  }
</script>
```

将上述代码放入 HTML 后，JavaScript 便可使用 `importmap` 中的命名键导入，例如本例中的 `@highlightjs`：

```js
import hljs from "@highlightjs/core.js";
import javascript from "@highlightjs/languages/javascript.min.js";

hljs.registerLanguage("javascript", javascript);
```

_注意：也可以直接从完全静态的 URL 导入，例如预构建的 ES6 Module CDN 资源。具体示例见[通过 CDN 获取](#通过-cdn-获取)。_

## 获取库

你可以获取托管版本或自定义构建的浏览器脚本，也可以使用服务端模块。浏览器脚本开箱即支持 AMD 和 CommonJS，因此无需从源码构建即可搭配 RequireJS 或 Browserify 使用。服务端模块也能与 Browserify 良好配合；此外，也可以选择专门面向浏览器的构建，而非服务端构建。

**不要直接链接到 GitHub。** 该库并不打算直接从源码运行，必须先经过构建。如果所有预打包选项都不适用，请参阅[构建文档][6]。

**关于 Almond。** 需要使用优化器为模块命名。例如：

```bash
r.js -o name=hljs paths.hljs=/path/to/highlight out=highlight.js
```

### 通过 CDN 获取

多个主流 CDN 都托管了 Highlight.js 的预构建版本，其中包含许多常用语言。

#### 子资源完整性

若要浏览器在执行 CDN 脚本前先进行校验，请从 [DIGESTS.md](https://github.com/highlightjs/cdn-release/blob/main/DIGESTS.md) 复制该文件对应的 SHA-384 摘要。请先在 CDN 项目中选出与脚本版本匹配的标签，再将下方占位符替换为完整摘要（包含 `sha384-`）：

```html
<script
  src="https://cdn.jsdelivr.net/gh/highlightjs/cdn-release@11.13.0/build/highlight.min.js"
  integrity="HASHGOESHERE"
  crossorigin="anonymous"
></script>
```

#### cdnjs（[链接](https://cdnjs.com/libraries/highlight.js)）

##### Common JS

```html
<link
  rel="stylesheet"
  href="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.13.0/styles/default.min.css"
/>
<script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.13.0/highlight.min.js"></script>
<!-- and it's easy to individually load additional languages -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.13.0/languages/go.min.js"></script>
```

##### ES6 Modules

```html
<link
  rel="stylesheet"
  href="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.13.0/styles/dark.min.css"
/>
<script type="module">
  import hljs from "https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.13.0/es/highlight.min.js";
  //  and it's easy to individually load additional languages
  import go from "https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.13.0/es/languages/go.min.js";
  hljs.registerLanguage("go", go);
</script>
```

#### jsdelivr（[链接](https://www.jsdelivr.com/package/gh/highlightjs/cdn-release)）

##### Common JS

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/gh/highlightjs/cdn-release@11.13.0/build/styles/default.min.css"
/>
<script src="https://cdn.jsdelivr.net/gh/highlightjs/cdn-release@11.13.0/build/highlight.min.js"></script>
<!-- and it's easy to individually load additional languages -->
<script src="https://cdn.jsdelivr.net/gh/highlightjs/cdn-release@11.13.0/build/languages/go.min.js"></script>
```

##### ES6 Modules

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/gh/highlightjs/cdn-release@11.13.0/build/styles/default.min.css"
/>
<script type="module">
  import hljs from "https://cdn.jsdelivr.net/gh/highlightjs/cdn-release@11.13.0/build/es/highlight.min.js";
  //  and it's easy to individually load additional languages
  import go from "https://cdn.jsdelivr.net/gh/highlightjs/cdn-release@11.13.0/build/es/languages/go.min.js";
  hljs.registerLanguage("go", go);
</script>
```

#### unpkg（[链接](https://unpkg.com/browse/@highlightjs/cdn-assets/)）

##### Common JS

```html
<link
  rel="stylesheet"
  href="https://unpkg.com/@highlightjs/cdn-assets@11.13.0/styles/default.min.css"
/>
<script src="https://unpkg.com/@highlightjs/cdn-assets@11.13.0/highlight.min.js"></script>
<!-- and it's easy to individually load additional languages -->
<script src="https://unpkg.com/@highlightjs/cdn-assets@11.13.0/languages/go.min.js"></script>
```

##### ES6 Modules

```html
<link
  rel="stylesheet"
  href="https://unpkg.com/@highlightjs/cdn-assets@11.13.0/styles/default.min.css"
/>
<script type="module">
  import hljs from "https://unpkg.com/@highlightjs/cdn-assets@11.13.0/es/highlight.min.js";
  //  and it's easy to individually load & register additional languages
  import go from "https://unpkg.com/@highlightjs/cdn-assets@11.13.0/es/languages/go.min.js";
  hljs.registerLanguage("go", go);
</script>
```

**注意：** _CDN 托管的 `highlight.min.js` 并未打包所有语言_，因为那样体积会非常大。默认打包的“common”语言列表可在[下载页][5]查看。

### 下载预构建的 CDN 资源

也可以下载并自行托管与官方 CDN 相同的资源。这些构建发布在 [cdn-release](https://github.com/highlightjs/cdn-release) GitHub 项目中。你可以用 `curl` 等工具从 CDN 端点轻松拉取单个文件，例如只需要 `highlight.min.js` 和一个 CSS 文件时。

此外还有 npm 包 [@highlightjs/cdn-assets](https://www.npmjs.com/package/@highlightjs/cdn-assets)。如果通过 `npm` 或 `yarn` 拉取资源更方便你的构建流程，可以使用它。

### 从官网下载

[下载页][5] 可以快速生成仅包含所需语言的自定义单文件压缩包。

**注意：**[从源码构建](#从源码构建) 得到的产物会比官网下载略小。

### 通过 NPM 包安装

包含所有受支持语言的 NPM 包可通过 NPM 或 Yarn 安装：

```bash
npm install highlight.js
# or
yarn add highlight.js
```

另一个 npm 包 [@highlightjs/cdn-assets](https://www.npmjs.com/package/@highlightjs/cdn-assets) 包含预构建的 CDN 资源，其中包括[可在浏览器中导入的 ES6 模块](#浏览器中的-es6-模块)：

```bash
npm install @highlightjs/cdn-assets
# or
yarn add @highlightjs/cdn-assets
```

也可以从源码构建该 NPM 包。

### 从源码构建

[当前源码][10] 始终可在 GitHub 上获取。

```bash
node tools/build.js -t node
node tools/build.js -t browser :common
node tools/build.js -t cdn :common
```

更多信息请参阅[构建文档][6]。

## 环境要求

Highlight.js 可在所有现代浏览器和当前受支持的 Node.js 版本中运行。参与核心库开发需要以下软件：

- Node.js >= 12.x
- npm >= 6.x

## 许可

Highlight.js 基于 BSD 许可发布。详情请参阅 [LICENSE][7] 文件。

## 链接

该库的官方网站是 <https://highlightjs.org/>。

API 及其他主题的深入文档见 <https://highlightjs.readthedocs.io/>。

核心团队与贡献者列表见 [CONTRIBUTORS.md][8] 文件。

[1]: http://highlightjs.readthedocs.io/en/latest/api.html#highlightall
[2]: http://highlightjs.readthedocs.io/en/latest/css-classes-reference.html
[3]: http://highlightjs.readthedocs.io/en/latest/api.html#highlightelement
[4]: http://highlightjs.readthedocs.io/en/latest/api.html#configure
[5]: https://highlightjs.org/download/
[6]: http://highlightjs.readthedocs.io/en/latest/building-testing.html
[7]: https://github.com/highlightjs/highlight.js/blob/main/LICENSE
[8]: https://github.com/highlightjs/highlight.js/blob/main/CONTRIBUTORS.md
[9]: https://github.com/highlightjs/highlight.js/blob/main/SUPPORTED_LANGUAGES.md
[10]: https://github.com/highlightjs/

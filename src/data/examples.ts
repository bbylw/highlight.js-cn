export interface CodeExample {
  id: string;
  label: string;
  language: string;
  filename: string;
  code: string;
}

export const codeExamples: CodeExample[] = [
  {
    id: "typescript",
    label: "TypeScript",
    language: "typescript",
    filename: "paint.ts",
    code: `import hljs from "highlight.js/lib/core";
import typescript from "highlight.js/lib/languages/typescript";

hljs.registerLanguage("typescript", typescript);

export function paint(source: string) {
  const { value, language, relevance } = hljs.highlight(source, {
    language: "typescript",
    ignoreIllegals: true,
  });

  return { html: value, language, score: relevance };
}`,
  },
  {
    id: "javascript",
    label: "JavaScript",
    language: "javascript",
    filename: "tokens.js",
    code: `const palette = ["#ffb454", "#ff6b9a", "#6bd5ff"];

export function tokenize(line) {
  return line
    .split(/\\s+/)
    .filter(Boolean)
    .map((word, index) => ({
      word,
      color: palette[index % palette.length],
    }));
}

console.log(tokenize("const code = 'let it shine'").length);`,
  },
  {
    id: "python",
    label: "Python",
    language: "python",
    filename: "highlight.py",
    code: `from dataclasses import dataclass

@dataclass
class Token:
    kind: str
    value: str

def highlight(source: str) -> list[Token]:
    """Turn plain text into readable colour."""
    return [Token("keyword", word) for word in source.split() if word.isalpha()]

# 自动识别语言后返回高亮结果
print(highlight("let it shine"))`,
  },
  {
    id: "rust",
    label: "Rust",
    language: "rust",
    filename: "theme.rs",
    code: `use std::collections::HashMap;

#[derive(Debug, Clone)]
struct Theme {
    name: &'static str,
    background: u32,
}

fn pick<'a>(themes: &'a [Theme], min: u32) -> Option<&'a Theme> {
    themes.iter().find(|theme| theme.background >= min)
}

fn main() {
    let themes = vec![Theme { name: "Tokyo Night", background: 0x1a1b26 }];
    println!("{:?}", pick(&themes, 0x101010));
}`,
  },
  {
    id: "go",
    label: "Go",
    language: "go",
    filename: "main.go",
    code: `package main

import (
	"fmt"
	"strings"
)

type Highlight struct {
	Language string
	Tokens   []string
}

func (h *Highlight) Render() string {
	return strings.Join(h.Tokens, " ")
}

func main() {
	result := &Highlight{Language: "go", Tokens: []string{"let", "it", "shine"}}
	fmt.Println(result.Render())
}`,
  },
  {
    id: "html",
    label: "HTML",
    language: "xml",
    filename: "card.html",
    code: `<article class="card" data-theme="tokyo-night">
  <h2>让代码自己发光</h2>
  <pre><code class="language-javascript">const glow = true;</code></pre>
  <button type="button" onclick="hljs.highlightAll()">重新上色</button>
</article>`,
  },
  {
    id: "css",
    label: "CSS",
    language: "css",
    filename: "code-card.css",
    code: `:root {
  --paper: #0b0d12;
  --keyword: #ff7b72;
  --string: #a5d6ff;
}

.code-card {
  background: linear-gradient(145deg, #10131c, #171b28);
  color: #e6edf3;
  border-radius: 18px;
  box-shadow: 0 24px 60px rgb(0 0 0 / 0.35);
}

@media (prefers-reduced-motion: reduce) {
  .code-card { animation: none; }
}`,
  },
  {
    id: "bash",
    label: "Bash",
    language: "bash",
    filename: "theme-check.sh",
    code: `#!/usr/bin/env bash
set -euo pipefail

THEME="\${1:-github-dark}"
OUT="dist/\${THEME}.min.css"

if [ ! -f "$OUT" ]; then
  echo "Missing \${OUT}"
  exit 1
fi

echo "Theme ready: \${THEME}"`,
  },
  {
    id: "sql",
    label: "SQL",
    language: "sql",
    filename: "grammars.sql",
    code: `SELECT
  language,
  COUNT(*) AS grammars,
  MAX(version) AS latest
FROM highlightjs_languages
WHERE enabled = TRUE
  AND category IN ('web', 'systems', 'data')
GROUP BY language
ORDER BY grammars DESC
LIMIT 5;`,
  },
];

export const defaultExample = codeExamples[0]!;

export const heroSnippet = `import hljs from "highlight.js";
import javascript
  from "highlight.js/lib/languages/javascript";

hljs.registerLanguage("javascript", javascript);

const source = "const glow = (code) => paint(code);";

// 让每一段语法，落在恰好的颜色里
const { value, language } = hljs.highlightAuto(source);

console.log(language); // javascript
console.log(value); // 输出高亮后的 HTML`;

import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";

const require = createRequire(import.meta.url);
const common = require("highlight.js/lib/common");
const commonIds = new Set(common.listLanguages());
const hljs = require("highlight.js");
const languages = hljs
  .listLanguages()
  .map((id) => {
    const grammar = hljs.getLanguage(id);
    const aliases = Array.from(new Set([id, ...(grammar?.aliases ?? [])]));
    return {
      id,
      name: grammar?.name ?? id,
      aliases,
      common: commonIds.has(id),
    };
  })
  .sort((a, b) => a.name.localeCompare(b.name, "en"));

const out = resolve("src/data/languages.generated.json");
writeFileSync(out, `${JSON.stringify(languages, null, 2)}\n`);
console.log(`Generated ${languages.length} languages (${commonIds.size} in common subset)`);

// Per-language dynamic loaders keep the initial playground bundle small:
// common languages come from highlight.js/lib/common, the rest load on demand.
const loaderLines = languages.map(
  (language) =>
    `  ${JSON.stringify(language.id)}: () => import("highlight.js/lib/languages/${language.id}.js"),`,
);
const loadersOut = resolve("src/data/language-loaders.generated.ts");
writeFileSync(
  loadersOut,
  `import type { LanguageFn } from "highlight.js";\n\n` +
    `export const languageLoaders: Record<string, () => Promise<{ default: LanguageFn }>> = {\n` +
    `${loaderLines.join("\n")}\n};\n`,
);
console.log(`Generated ${languages.length} dynamic language loaders`);

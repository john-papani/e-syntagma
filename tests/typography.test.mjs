import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import postcss from "postcss";
import tailwind from "@tailwindcss/postcss";

test("compiled article typography resolves fonts on body and retains heading hierarchy", async () => {
  const file = fileURLToPath(
    new URL("../src/app/globals.css", import.meta.url),
  );
  const result = await postcss([tailwind()]).process(
    await readFile(file, "utf8"),
    { from: file },
  );
  const rules = new Map();
  result.root.walkRules((rule) => {
    if (rule.parent.type === "root") rules.set(rule.selector, rule);
  });
  const declarations = (selector) =>
    Object.fromEntries(
      rules
        .get(selector)
        .nodes.filter((node) => node.type === "decl")
        .map((node) => [node.prop, node.value]),
    );
  const body = declarations("body");
  assert.ok(body["--font-serif"].includes("--font-editorial"));
  assert.ok(body["--font-sans"].includes("--font-interface"));
  const title = declarations(".article-heading h1");
  assert.equal(title["font-weight"], "600");
  assert.equal(title["font-family"], "var(--font-sans)");
  assert.equal(title["font-size"], "clamp(1.375rem, 2.5vw, 1.75rem)");
  assert.equal(
    declarations(".constitutional-text")["font-family"],
    "var(--font-serif)",
  );
  assert.equal(declarations(".constitutional-text")["line-height"], "1.8");
  assert.deepEqual(
    [...rules.keys()].filter((selector) =>
      Object.values(declarations(selector)).some((value) =>
        value.includes("var(--font-serif)"),
      ),
    ),
    [".search-excerpt", ".constitutional-text"],
  );
});

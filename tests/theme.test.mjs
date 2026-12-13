import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const layout = readFileSync(
  new URL("../src/app/layout.js", import.meta.url),
  "utf8",
);
const navbar = readFileSync(
  new URL("../src/app/Components/Navbar.js", import.meta.url),
  "utf8",
);
const initialize = layout.match(/__html: `([^`]+)`/)[1];
const toggleBody = navbar.match(
  /onClick=\{\(\) => \{([\s\S]*?)\n          \}\}/,
)[1];
const toggle = `{${toggleBody}}`;

test("theme restores, toggles both ways and survives blocked storage", () => {
  let saved = "dark";
  const document = { documentElement: { dataset: {} } };
  const context = {
    document,
    localStorage: {
      getItem: () => saved,
      setItem: (key, value) => {
        saved = value;
      },
    },
  };
  runInNewContext(initialize, context);
  assert.equal(document.documentElement.dataset.theme, "dark");
  runInNewContext(toggle, context);
  assert.equal(saved, "light");
  assert.equal(document.documentElement.dataset.theme, "light");
  runInNewContext(toggle, context);
  assert.equal(saved, "dark");
  context.localStorage = {
    getItem: () => {
      throw new Error("blocked");
    },
    setItem: () => {
      throw new Error("blocked");
    },
  };
  assert.doesNotThrow(() => runInNewContext(initialize, context));
  assert.doesNotThrow(() => runInNewContext(toggle, context));
  assert.equal(document.documentElement.dataset.theme, "light");
});

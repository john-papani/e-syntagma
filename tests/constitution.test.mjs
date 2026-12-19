import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile(
  new URL("../src/app/Components/constitution.js", import.meta.url),
  "utf8",
);
const {
  sections,
  parts,
  articleId,
  articleTitle,
  sectionFor,
  paragraphParts,
  normalize,
  searchArticles,
} = await import(
  `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`
);
const articles = JSON.parse(
  await readFile(new URL("../public/syntagma.json", import.meta.url), "utf8"),
);

test("article number queries match the exact article, including Greek suffixes", () => {
  for (const [query, expected] of [
    ["1", ["1"]],
    ["Άρθρο 16", ["16"]],
    ["Άρθρο 5Α", ["5α"]],
    ["999", []],
  ]) {
    assert.deepEqual(searchArticles(articles, normalize(query)).map(articleId), expected);
  }
  assert.ok(searchArticles(articles, "εκπαιδευση").length > 0);
});

test("every article has one stable route, section and constitutional part", () => {
  assert.equal(new Set(articles.map(articleId)).size, articles.length);
  for (const article of articles) {
    const section = sectionFor(article);
    assert.ok(section, article.title);
    assert.equal(
      parts.filter((part) => part.sections.includes(section.id)).length,
      1,
    );
    assert.equal(
      sections.filter(
        (item) =>
          parseInt(articleId(article), 10) >= item.from &&
          parseInt(articleId(article), 10) <= item.to,
      ).length,
      1,
    );
  }
  for (const suffix of ["5α", "9α", "100α", "101α"])
    assert.ok(articles.some((article) => articleId(article) === suffix));
});

test("separate paragraph numbers preserve every character of the constitutional content", () => {
  for (const article of articles)
    for (const text of article.content) {
      const { number, body } = paragraphParts(text);
      assert.equal(number + body, text);
    }
  assert.deepEqual(paragraphParts("12.  Κείμενο"), {
    number: "12.  ",
    body: "Κείμενο",
  });
  assert.deepEqual(paragraphParts("Καταργείται"), {
    number: "",
    body: "Καταργείται",
  });
});

test("full titles retain internal separators and Greek search ignores accents", () => {
  assert.ok(
    articleTitle(
      articles.find((article) => articleId(article) === "116"),
    ).includes("ανδρών - γυναικών"),
  );
  assert.equal(normalize("Σύνταγμα"), normalize("ΣΥΝΤΑΓΜΑ"));
  const query = "προσωπικά δεδομένα";
  assert.equal(
    new URLSearchParams(new URLSearchParams({ q: query }).toString()).get("q"),
    query,
  );
});

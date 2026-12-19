"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import articles from "../../../public/syntagma.json";
import ArticleNav from "./ArticleNav";
import SearchForm from "./SearchForm";
import {
  sections,
  sectionFor,
  articleId,
  articleTitle,
  normalize,
  searchArticles,
} from "./constitution";

function SearchExcerpt({ article, term }) {
  const paragraph = article.content.find((text) =>
    normalize(text).includes(term),
  );
  if (!paragraph) return null;
  const index = normalize(paragraph).indexOf(term);
  const start = Math.max(0, index - 70);
  const end = Math.min(paragraph.length, index + term.length + 110);
  return (
    <p className="search-excerpt">
      <span className="sr-only">Απόσπασμα: </span>
      {start > 0 && "…"}
      {paragraph.slice(start, index)}
      <mark>{paragraph.slice(index, index + term.length)}</mark>
      {paragraph.slice(index + term.length, end)}
      {end < paragraph.length && "…"}
    </p>
  );
}

export default function Articles() {
  const params = useSearchParams();
  const query = params.get("q") || "";
  const term = normalize(query.trim());
  const selected =
    sections.find((section) => section.id === params.get("section")) ||
    sections[0];
  const visible = term
    ? searchArticles(articles, term)
    : articles.filter((article) => sectionFor(article).id === selected.id);
  const context = new URLSearchParams();
  context.set("section", selected.id);
  if (query) context.set("q", query);

  function updateSearch(value) {
    const url = new URL(window.location.href);
    if (value) url.searchParams.set("q", value);
    else url.searchParams.delete("q");
    window.history.replaceState(null, "", url);
  }

  return (
    <div className="constitution-shell">
      <div className="constitution-layout">
        <ArticleNav selected={selected} />
        <section
          className="constitution-content"
          aria-labelledby="section-heading"
          tabIndex={0}
        >
          <div className="section-heading">
            <div>
              <p className="index-label">
                {term ? "Αναζήτηση σε όλο το Σύνταγμα" : `Ενότητα ${sections.indexOf(selected) + 1} από ${sections.length} · ${selected.part}`}
              </p>
              <h2 id="section-heading">
                {term ? `Αποτελέσματα για «${query.trim()}»` : selected.title}
              </h2>
            </div>
            <div className="index-search-controls">
              <SearchForm
                key={query}
                id="index-search"
                query={query}
                section={selected.id}
                placeholder="Αναζήτηση"
              />
              {term && (
                <button
                  type="button"
                  className="clear-search"
                  onClick={() => updateSearch("")}
                >
                  Καθαρισμός
                </button>
              )}
            </div>
          </div>
          {visible.length === 0 ? (
            <div className="search-empty">
              <h3>Δεν βρέθηκαν άρθρα</h3>
              <p>Δοκίμασε μια πιο σύντομη λέξη ή τον αριθμό του άρθρου.</p>
              <button onClick={() => updateSearch("")}>
                Επιστροφή στο ευρετήριο
              </button>
            </div>
          ) : (
            <ol className="article-index">
              {visible.map((article) => (
                <li key={articleId(article)}>
                  <Link
                    href={`/syntagma/${articleId(article)}?${context}`}
                    className="article-index-link"
                  >
                    <span className="article-number">
                      Άρθρο {articleId(article).toUpperCase()}
                    </span>
                    <span className="article-index-copy">
                      <span className="article-index-title">
                        {articleTitle(article)}
                      </span>
                      {term && (
                        <>
                          <span className="result-section">
                            {sectionFor(article).title}
                          </span>
                          <SearchExcerpt article={article} term={term} />
                        </>
                      )}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          )}
        </section>
      </div>
    </div>
  );
}

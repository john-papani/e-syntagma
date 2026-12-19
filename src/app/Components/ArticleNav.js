import Link from "next/link";
import {
  parts,
  sections,
  articleId,
  articleTitle,
  sectionFor,
} from "./constitution";

export default function ArticleNav({
  selected,
  articles,
  currentId,
  query = "",
}) {
  const context = new URLSearchParams({ section: selected.id });
  if (query) context.set("q", query);
  return (
    <aside className="library-sidebar article-sidebar">
      <details className="sidebar-disclosure" key={currentId ?? selected.id}>
        <summary className="sidebar-summary">
          <span>
            <strong>Περιεχόμενα</strong>
            <span className="sidebar-summary-section">{selected.title}</span>
          </span>
        </summary>
        <nav
          aria-label={
            articles
              ? "Ενότητες και άρθρα αυτού του Μέρους"
              : "Μέρη του Συντάγματος"
          }
          className="sidebar-content"
        >
          {articles ? (
            <>
              <p className="toc-part-title">{selected.part.split(" · ")[0]}</p>
              {sections
                .filter((section) =>
                  articles.some(
                    (article) => sectionFor(article).id === section.id,
                  ),
                )
                .map((section) => (
                  <details
                    className="toc-section"
                    key={section.id}
                    open={section.id === selected.id}
                  >
                    <summary>{section.title}</summary>
                    <ol className="section-articles">
                      {articles
                        .filter(
                          (article) => sectionFor(article).id === section.id,
                        )
                        .map((article) => (
                          <li key={articleId(article)}>
                            <Link
                              href={`/syntagma/${articleId(article)}?${context}`}
                              aria-current={
                                currentId === articleId(article)
                                  ? "page"
                                  : undefined
                              }
                            >
                              <span>{articleId(article).toUpperCase()}</span>
                              <span className="toc-article-title">
                                {articleTitle(article)}
                              </span>
                            </Link>
                          </li>
                        ))}
                    </ol>
                  </details>
                ))}
            </>
          ) : (
            parts.map((part, index) => (
              <div className="sidebar-part" key={part.id}>
                <p className="sidebar-part-label">
                  Μέρος {["πρώτο", "δεύτερο", "τρίτο", "τέταρτο"][index]}
                </p>
                {part.sections.map((id) => {
                  const section = sections.find((item) => item.id === id);
                  return (
                    <Link
                      key={id}
                      href={`/syntagma?section=${id}`}
                      scroll={false}
                      aria-current={selected.id === id ? "page" : undefined}
                    >
                      <span>{section.title}</span>
                      <small>
                        {section.from}
                        {section.from !== section.to ? `–${section.to}` : ""}
                      </small>
                    </Link>
                  );
                })}
              </div>
            ))
          )}
        </nav>
      </details>
    </aside>
  );
}

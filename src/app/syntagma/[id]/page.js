import Link from "next/link";
import { notFound } from "next/navigation";
import articles from "../../../../public/syntagma.json";
import {
  articleId,
  articleTitle,
  sectionFor,
  parts,
} from "../../Components/constitution";
import ArticleNav from "../../Components/ArticleNav";
import Breadcrumbs from "../../Components/Breadcrumbs";
import ArticleMetadata from "../../Components/ArticleMetadata";
import ArticleReader from "../../Components/ArticleReader";

export default async function ArticlePage({ params, searchParams }) {
  const { id } = await params;
  const context = await searchParams;
  const index = articles.findIndex(
    (article) => articleId(article) === id.toLowerCase(),
  );
  if (index < 0) notFound();
  const article = articles[index];
  const selected = sectionFor(article);
  const activePart = parts.find((part) => part.sections.includes(selected.id));
  const query = typeof context.q === "string" ? context.q : "";
  const backParams = new URLSearchParams({
    section:
      typeof context.section === "string" ? context.section : selected.id,
  });
  if (query) backParams.set("q", query);
  const backHref = `/syntagma?${backParams}`;
  const neighbors = [
    { article: articles[index - 1], label: "Προηγούμενο άρθρο" },
    { article: articles[index + 1], label: "Επόμενο άρθρο" },
  ];

  return (
    <div className="site-container detail-page">
      <ArticleReader
        key={articleId(article)}
        text={[article.title, ...article.content].join("\n\n")}
        sidebar={
          <ArticleNav
            selected={selected}
            articles={articles.filter((item) =>
              activePart.sections.includes(sectionFor(item).id),
            )}
            currentId={articleId(article)}
            query={query}
          />
        }
        heading={
          <>
            <Breadcrumbs
              items={[
                { label: "Αρχική", href: "/" },
                {
                  label: query ? "Αποτελέσματα αναζήτησης" : "Σύνταγμα",
                  href: backHref,
                },
                { label: `Άρθρο ${articleId(article).toUpperCase()}` },
              ]}
            />
            <header className="article-heading">
              <h2>{articleTitle(article)}</h2>
              <ArticleMetadata article={article} id={articleId(article)} />
            </header>
          </>
        }
        navigation={
          <nav
            className="adjacent-articles"
            aria-label="Προηγούμενο και επόμενο άρθρο"
          >
            {neighbors.map(({ article: neighbor, label }, index) => (
              <div key={label}>
                {neighbor && (
                  <Link href={`/syntagma/${articleId(neighbor)}?${backParams}`}>
                    <small>
                      {index === 0 ? "← " : ""}
                      {label}
                      {index === 1 ? " →" : ""}
                    </small>
                    <span>Άρθρο {articleId(neighbor).toUpperCase()}</span>
                    <strong>{articleTitle(neighbor)}</strong>
                  </Link>
                )}
              </div>
            ))}
          </nav>
        }
      >
        {article.content.map((paragraph, index) => (
          <p
            id={`paragraph-${index + 1}`}
            key={index}
            className={paragraph === "Καταργείται" ? "repealed" : undefined}
          >
            {paragraph}
          </p>
        ))}
      </ArticleReader>
    </div>
  );
}

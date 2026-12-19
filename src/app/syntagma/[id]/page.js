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

function findArticleIndex(id) {
  return articles.findIndex((article) => articleId(article) === id.toLowerCase());
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const article = articles[findArticleIndex(id)];
  if (!article) return { title: "Το άρθρο δεν βρέθηκε" };

  const number = `Άρθρο ${articleId(article).toUpperCase()}`;
  const title = articleTitle(article);
  return { title: title ? `${number} — ${title}` : number };
}

export default async function ArticlePage({ params, searchParams }) {
  const { id } = await params;
  const context = await searchParams;
  const index = findArticleIndex(id);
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
              <h1>
                {articleTitle(article)}
              </h1>
              <ArticleMetadata article={article} id={articleId(article)} />
            </header>
          </>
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

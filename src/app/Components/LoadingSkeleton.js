function Line({ width = "100%", className = "" }) {
  return <span className={`skeleton-line ${className}`} style={{ width }} />;
}

function SidebarSkeleton() {
  return (
    <aside className="library-sidebar skeleton-sidebar" aria-hidden="true">
      <Line width="75%" />
      <div className="skeleton-sidebar-lines">
        {Array.from({ length: 10 }, (_, index) => (
          <Line key={index} width={index % 3 === 0 ? "60%" : "90%"} />
        ))}
      </div>
    </aside>
  );
}

export function ArticleListSkeleton() {
  return (
    <div
      className="constitution-shell loading-skeleton"
      role="status"
      aria-live="polite"
    >
      <span className="sr-only">Φόρτωση ευρετηρίου άρθρων…</span>
      <div className="constitution-layout">
        <SidebarSkeleton />
        <section className="constitution-content" aria-hidden="true">
          <Line width="20%" />
          <Line width="55%" className="skeleton-section-title" />
          <Line width="15%" />
          <div className="article-index skeleton-rows">
            {Array.from({ length: 8 }, (_, index) => (
              <div className="article-index-link" key={index}>
                <span className="article-number">
                  <Line width="75%" />
                </span>
                <span className="article-index-copy">
                  <Line width={index % 2 ? "80%" : "55%"} />
                </span>
                <span className="article-arrow">
                  <Line className="skeleton-arrow" />
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export function ArticleSkeleton() {
  return (
    <div
      className="site-container detail-page loading-skeleton"
      role="status"
      aria-live="polite"
    >
      <span className="sr-only">Φόρτωση κειμένου άρθρου…</span>
      <div className="reader-layout">
        <SidebarSkeleton />
        <div className="reading-document" aria-hidden="true">
          <div className="breadcrumbs">
            <Line width="35%" />
          </div>
          <header className="article-heading">
            <Line width="12%" />
            <Line width="80%" className="skeleton-title" />
            <Line width="55%" className="skeleton-title" />
            <div className="article-metadata">
              <Line width="65%" />
            </div>
          </header>
          <div className="reading-toolbar">
            {Array.from({ length: 6 }, (_, index) => (
              <Line key={index} className="skeleton-tool" />
            ))}
          </div>
          <div className="constitutional-text">
            {Array.from({ length: 4 }, (_, index) => (
              <div className="skeleton-paragraph" key={index}>
                <Line />
                <Line width="95%" />
                <Line width="70%" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PageSkeleton() {
  return (
    <div
      className="reading-container reading-page loading-skeleton"
      role="status"
      aria-live="polite"
    >
      <span className="sr-only">Φόρτωση σελίδας…</span>
      <div aria-hidden="true">
        <Line width="25%" />
        <Line width="80%" className="skeleton-title" />
        <div className="skeleton-paragraph">
          <Line />
          <Line width="90%" />
          <Line width="70%" />
        </div>
      </div>
    </div>
  );
}

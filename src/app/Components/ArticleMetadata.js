export default function ArticleMetadata({ article, id }) {
  const officialId = id.replace(/α$/i, "A");
  return (
    <dl className="article-metadata">
      <div>
        <dt>Επίσημο κείμενο</dt>
        <dd>
          <a
            href={`https://www.hellenicparliament.gr/Vouli-ton-Ellinon/To-Politevma/Syntagma/article-${officialId}/`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Βουλή των Ελλήνων ↗
          </a>
        </dd>
      </div>
      {article.date && (
        <div>
          <dt>Ημερομηνία στο αρχείο</dt>
          <dd>{article.date}</dd>
        </div>
      )}
      {article.link && (
        <div>
          <dt>Πηγή δεδομένων</dt>
          <dd>
            <a href={article.link} target="_blank" rel="noopener noreferrer">
              Αρχική καταχώριση ↗
            </a>
          </dd>
        </div>
      )}
    </dl>
  );
}

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-grid">
        <nav aria-label="Πληροφορίες και πηγές">
          <Link href="/about">Σχετικά</Link>
          <a
            href="https://www.hellenicparliament.gr/Vouli-ton-Ellinon/To-Politevma/Syntagma/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Επίσημο κείμενο ↗
          </a>
          <a
            href="https://github.com/john-papani/e-syntagma"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>
        </nav>
        <p>e-Syntagma · Ανεξάρτητο ψηφιακό εγχείρημα.</p>
      </div>
    </footer>
  );
}

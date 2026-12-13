import Link from "next/link";

export const metadata = {
  title: "Το εγχείρημα · e-Syntagma",
  description:
    "Ο σκοπός, το περιεχόμενο και οι πηγές του e-Syntagma, ενός ανεξάρτητου ψηφιακού εγχειρήματος για τη μελέτη του Συντάγματος της Ελλάδας.",
};

export default function AboutPage() {
  return (
    <article className="site-container about-page">
      <header className="about-introduction">
        <div>
          <h1>Το Σύνταγμα, προσβάσιμο σε όλους.</h1>
        </div>
        <div className="about-lead">
          <p>
            Το e-Syntagma είναι μια ψηφιακή βιβλιοθήκη του Συντάγματος της
            Ελλάδας. Δημιουργήθηκε για να διευκολύνει την πρόσβαση στο κείμενο
            και τη μελέτη του.
          </p>
          <Link className="text-link" href="/syntagma">
            Περιήγηση στο Σύνταγμα →
          </Link>
        </div>
      </header>

      <div className="about-sections">
        <div className="about-feature-grid">
          <section className="about-feature" aria-labelledby="about-purpose">
            <h2 id="about-purpose">Ο σκοπός</h2>
            <p>
              Να μπορεί κάθε αναγνώστης να βρίσκει τη διάταξη που τον ενδιαφέρει
              και να τη διαβάζει χωρίς περισπασμούς, είτε για μια γρήγορη
              αναφορά είτε για συστηματική μελέτη.
            </p>
          </section>

          <section className="about-feature" aria-labelledby="about-content">
            <h2 id="about-content">Το περιεχόμενο</h2>
            <p>
              Τα άρθρα οργανώνονται στα τέσσερα Μέρη και στις ενότητες του
              Συντάγματος, με αναζήτηση σε τίτλους και κείμενο. Κάθε άρθρο έχει
              ξεχωριστή σελίδα ανάγνωσης με τις πηγές του.
            </p>
          </section>
        </div>

        <div className="about-reference-grid">
          <section aria-labelledby="about-sources">
            <h2 id="about-sources">Πηγές και αξιοπιστία</h2>
            <p>
              Για την επιβεβαίωση μιας διάταξης, ανατρέξτε στο επίσημο κείμενο
              της Βουλής των Ελλήνων.
            </p>
            <a
              className="about-source-link"
              href="https://www.hellenicparliament.gr/Vouli-ton-Ellinon/To-Politevma/Syntagma/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Βουλή των Ελλήνων · Επίσημο Σύνταγμα{" "}
              <span aria-hidden="true">↗</span>
              <span className="sr-only"> (ανοίγει σε νέα καρτέλα)</span>
            </a>
            <p className="about-secondary">
              Η προέλευση των δεδομένων τεκμηριώνεται στο{" "}
              <a
                href="https://github.com/john-papani/syntagma-web-scraping"
                target="_blank"
                rel="noopener noreferrer"
              >
                αποθετήριο συλλογής δεδομένων
                <span className="sr-only"> (ανοίγει σε νέα καρτέλα)</span>
              </a>
              .
            </p>
          </section>

          <section aria-labelledby="about-creator">
            <h2 id="about-creator">Ο δημιουργός</h2>
            <p className="about-creator-name">Ιωάννης Παπανικολάου</p>
            <p>
              Ένα προσωπικό ψηφιακό εγχείρημα, με τον κώδικα διαθέσιμο στο
              GitHub.
            </p>
            <nav
              className="about-creator-links"
              aria-label="Σύνδεσμοι δημιουργού"
            >
              <a
                href="https://github.com/john-papani"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub <span aria-hidden="true">↗</span>
                <span className="sr-only"> (ανοίγει σε νέα καρτέλα)</span>
              </a>
              <a
                href="https://john-papani.github.io/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Προσωπική ιστοσελίδα <span aria-hidden="true">↗</span>
                <span className="sr-only"> (ανοίγει σε νέα καρτέλα)</span>
              </a>
              <a
                href="https://github.com/john-papani/e-syntagma"
                target="_blank"
                rel="noopener noreferrer"
              >
                Κώδικας του έργου <span aria-hidden="true">↗</span>
                <span className="sr-only"> (ανοίγει σε νέα καρτέλα)</span>
              </a>
            </nav>
          </section>
        </div>
      </div>

      <aside
        className="about-notice"
        aria-label="Διευκρίνιση για τη χρήση του περιεχομένου"
      >
        Ανεξάρτητο εκπαιδευτικό εγχείρημα, χωρίς επίσημη ιδιότητα. Δεν
        υποκαθιστά το κείμενο που δημοσιεύει η Βουλή των Ελλήνων.
      </aside>
    </article>
  );
}

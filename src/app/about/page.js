import Link from "next/link";

export const metadata = {
  title: "Το εγχείρημα",
  description:
    "Ο σκοπός, το περιεχόμενο και οι πηγές του e-Syntagma, ενός ανεξάρτητου ψηφιακού εγχειρήματος για τη μελέτη του Συντάγματος της Ελλάδας.",
};

export default function AboutPage() {
  return (
    <article className="site-container about-page">
      <div className="about-layout">
        <header className="about-introduction">
          <h1>Το Σύνταγμα, προσβάσιμο σε όλους.</h1>
          <div className="about-lead">
            <p>
              Το e-Syntagma είναι μια ψηφιακή βιβλιοθήκη του Συντάγματος της
              Ελλάδας. Δημιουργήθηκε για να βρίσκει κάθε αναγνώστης τη διάταξη
              που τον ενδιαφέρει και να τη διαβάζει χωρίς περισπασμούς, είτε για
              μια γρήγορη αναφορά είτε για συστηματική μελέτη.
            </p>
            <p>
              Τα άρθρα οργανώνονται στα τέσσερα Μέρη και στις ενότητες του
              Συντάγματος, με αναζήτηση σε τίτλους και κείμενο. Κάθε άρθρο έχει
              ξεχωριστή σελίδα ανάγνωσης με τις πηγές του.
            </p>
            <Link className="text-link" href="/syntagma">
              Περιήγηση στο Σύνταγμα
            </Link>
          </div>
        </header>

        <section className="about-sources" aria-labelledby="about-sources">
          <h2 id="about-sources">Πηγές και αξιοπιστία</h2>
          <p>
            Για την επιβεβαίωση μιας διάταξης, ανατρέξτε στο επίσημο κείμενο της
            Βουλής των Ελλήνων.
          </p>
          <a
            className="about-source-link"
            href="https://www.hellenicparliament.gr/Vouli-ton-Ellinon/To-Politevma/Syntagma/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Βουλή των Ελλήνων · Επίσημο Σύνταγμα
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
          <p className="about-notice font-bold">
            Ανεξάρτητο εκπαιδευτικό εγχείρημα, χωρίς επίσημη ιδιότητα. Δεν
            υποκαθιστά το κείμενο που δημοσιεύει η Βουλή των Ελλήνων.
          </p>
        </section>
      </div>

      <footer className="about-signature">
        <p className="about-creator-name">Ιωάννης Παπανικολάου</p>
        <nav className="about-creator-links" aria-label="Σύνδεσμοι δημιουργού">
          <a
            href="https://github.com/john-papani"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
            <span className="sr-only"> (ανοίγει σε νέα καρτέλα)</span>
          </a>
          <a
            href="https://john-papani.github.io/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Προσωπική ιστοσελίδα
            <span className="sr-only"> (ανοίγει σε νέα καρτέλα)</span>
          </a>
          <a
            href="https://github.com/john-papani/e-syntagma"
            target="_blank"
            rel="noopener noreferrer"
          >
            Κώδικας του έργου
            <span className="sr-only"> (ανοίγει σε νέα καρτέλα)</span>
          </a>
        </nav>
      </footer>
    </article>
  );
}

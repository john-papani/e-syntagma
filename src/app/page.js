import Link from "next/link";
import SearchForm from "./Components/SearchForm";

export default function HomePage() {
  return (
    <div className="site-container home-page">
      <section className="home-introduction">
        <div>
          <p className="eyebrow">Ανεξάρτητη ψηφιακή βιβλιοθήκη</p>
          <h1>
            Το Σύνταγμα.
            <br />
            Ανοιχτό στη μελέτη.
          </h1>
          <p className="home-description">
            Το κείμενο του Συντάγματος της Ελλάδας, οργανωμένο για αναζήτηση,
            περιήγηση και προσεκτική ανάγνωση.
          </p>
          <Link className="primary-link" href="/syntagma">
            Περιήγηση στο Σύνταγμα <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="home-search">
          <p className="eyebrow">Βρες το άρθρο που αναζητάς</p>
          <SearchForm id="home-search" />
          <p>Αναζήτηση με αριθμό άρθρου, θέμα ή λέξη από το κείμενο.</p>
          <a
            className="text-link"
            href="https://www.hellenicparliament.gr/Vouli-ton-Ellinon/To-Politevma/Syntagma/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Το επίσημο κείμενο στη Βουλή ↗
          </a>
        </div>
      </section>
      {/* <section className="home-contents" aria-labelledby="home-contents-title">
        <div className="home-section-heading">
          <h2 id="home-contents-title">Τέσσερα Μέρη. Ένα κείμενο αναφοράς.</h2>
          <Link className="text-link" href="/syntagma">
            Όλα τα περιεχόμενα →
          </Link>
        </div>
        <ol>
          {parts.map((part, index) => (
            <li key={part.id}>
              <Link href={`/syntagma?section=${part.sections[0]}`}>
                <span className="eyebrow">Μέρος {index + 1}</span>
                <h3>{part.title}</h3>
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ol>
      </section> */}
    </div>
  );
}

import Link from "next/link";
import SearchForm from "./Components/SearchForm";

export default function HomePage() {
  return (
    <div className="site-container home-page">
      <section className="home-introduction">
        <div>
          <h1>
            Το Σύνταγμα.
            <br />
            Ανοιχτό στη μελέτη.
          </h1>
          <p className="home-description">
            Το κείμενο του Συντάγματος της Ελλάδας, οργανωμένο για αναζήτηση,
            περιήγηση και προσεκτική ανάγνωση.
          </p>
          <div className="home-search">
            <SearchForm
              id="home-search"
              placeholder="π.χ. Άρθρο 16 ή εκπαίδευση"
            />
          </div>
          <div className="home-actions">
            <Link className="primary-link" href="/syntagma">
              Περιήγηση στο Σύνταγμα
            </Link>
          </div>
        </div>
      </section>
      {/* <section className="home-contents" aria-labelledby="home-contents-title">
        <div className="home-section-heading">
          <h2 id="home-contents-title">Τέσσερα Μέρη. Ένα κείμενο αναφοράς.</h2>
          <Link className="text-link" href="/syntagma">
            Όλα τα περιεχόμενα
          </Link>
        </div>
        <ol>
          {parts.map((part, index) => (
            <li key={part.id}>
              <Link href={`/syntagma?section=${part.sections[0]}`}>
                <span className="eyebrow">Μέρος {index + 1}</span>
                <h3>{part.title}</h3>
              </Link>
            </li>
          ))}
        </ol>
      </section> */}
    </div>
  );
}

export default function SearchForm({ id = 'global-search', className = '' }) {
  return <form action="/syntagma" role="search" className={`search-form ${className}`}><label className="sr-only" htmlFor={id}>Αναζήτηση στο Σύνταγμα</label><input id={id} type="search" name="q" placeholder="Αναζήτηση στο Σύνταγμα" /><button type="submit">Εύρεση</button></form>;
}

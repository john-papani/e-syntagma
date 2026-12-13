export default function SearchForm({ id = "global-search", className = "" }) {
  return (
    <form
      action="/syntagma"
      role="search"
      className={`search-form ${className}`}
    >
      <label className="sr-only" htmlFor={id}>
        Αναζήτηση στο Σύνταγμα
      </label>
      <input
        id={id}
        type="search"
        name="q"
        placeholder="Αναζήτηση στο Σύνταγμα"
      />
      <button type="submit" aria-label="Αναζήτηση">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true" focusable="false">
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="m16 16 4 4" />
        </svg>
      </button>
    </form>
  );
}

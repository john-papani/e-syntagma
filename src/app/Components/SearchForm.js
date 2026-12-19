export default function SearchForm({
  id = "global-search",
  className = "",
  placeholder = "Αναζήτηση στο Σύνταγμα",
  query,
  section,
}) {
  return (
    <form
      action="/syntagma"
      role="search"
      className={`search-form ${className}`}
      aria-label={id === "index-search" ? "Αναζήτηση στο ευρετήριο" : undefined}
    >
      {section && <input type="hidden" name="section" value={section} />}
      <label className="sr-only" htmlFor={id}>
        Αναζήτηση στο Σύνταγμα
      </label>
      <input
        id={id}
        type="search"
        name="q"
        placeholder={placeholder}
        defaultValue={query}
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

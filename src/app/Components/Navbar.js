"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import SearchForm from "./SearchForm";

export default function Navbar() {
  const pathname = usePathname();
  return (
    <header className="site-header">
      <div className="site-container header-inner">
        <Link href="/" className="brand">
          <span>e-Syntagma</span>
        </Link>
        <button
          type="button"
          className="theme-toggle"
          aria-label="Εναλλαγή φωτεινής και σκούρας εμφάνισης"
          title="Εναλλαγή φωτεινής και σκούρας εμφάνισης"
          onClick={() => {
            const root = document.documentElement;
            const theme = root.dataset.theme === "dark" ? "light" : "dark";
            root.dataset.theme = theme;
            try {
              localStorage.setItem("theme", theme);
            } catch {
              // Keep the toggle usable when browser storage is unavailable.
            }
          }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
          </svg>
        </button>
        <details className="header-disclosure" key={pathname}>
          <summary>Μενού & αναζήτηση</summary>
          <div className="header-controls">
            <nav aria-label="Κύρια πλοήγηση">
              <Link
                href="/syntagma"
                aria-current={
                  pathname.startsWith("/syntagma") ? "page" : undefined
                }
              >
                Το Σύνταγμα
              </Link>
              <Link
                href="/about"
                aria-current={pathname === "/about" ? "page" : undefined}
              >
                Το εγχείρημα
              </Link>
            </nav>
            <SearchForm />
          </div>
        </details>
      </div>
    </header>
  );
}

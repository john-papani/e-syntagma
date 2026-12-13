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

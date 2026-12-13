import Link from "next/link";

export default function NotFound() {
  return (
    <div className="reading-container reading-page">
      <p className="eyebrow">Το άρθρο δεν βρέθηκε</p>
      <h1 className="page-title">Επιστροφή στο Σύνταγμα</h1>
      <p className="mt-4 mb-6">
        Έλεγξε τον αριθμό του άρθρου ή χρησιμοποίησε το ευρετήριο.
      </p>
      <Link className="text-link" href="/syntagma">
        Άνοιγμα ευρετηρίου →
      </Link>
    </div>
  );
}

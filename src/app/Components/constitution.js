// Structure verified against the Hellenic Parliament constitution index.
export const sections = [
  {
    id: "basics",
    part: "Μέρος πρώτο",
    title: "Βασικές διατάξεις",
    from: 1,
    to: 3,
  },
  {
    id: "rights",
    part: "Μέρος δεύτερο",
    title: "Ατομικά και κοινωνικά δικαιώματα",
    from: 4,
    to: 25,
  },
  {
    id: "state",
    part: "Μέρος τρίτο · Τμήμα Α΄",
    title: "Σύνταξη της Πολιτείας",
    from: 26,
    to: 29,
  },
  {
    id: "president",
    part: "Μέρος τρίτο · Τμήμα Β΄",
    title: "Πρόεδρος της Δημοκρατίας",
    from: 30,
    to: 50,
  },
  {
    id: "parliament",
    part: "Μέρος τρίτο · Τμήμα Γ΄",
    title: "Βουλή",
    from: 51,
    to: 80,
  },
  {
    id: "government",
    part: "Μέρος τρίτο · Τμήμα Δ΄",
    title: "Κυβέρνηση",
    from: 81,
    to: 86,
  },
  {
    id: "justice",
    part: "Μέρος τρίτο · Τμήμα Ε΄",
    title: "Δικαστική εξουσία",
    from: 87,
    to: 100,
  },
  {
    id: "administration",
    part: "Μέρος τρίτο · Τμήμα ΣΤ΄",
    title: "Διοίκηση",
    from: 101,
    to: 105,
  },
  {
    id: "special",
    part: "Μέρος τέταρτο · Τμήμα Α΄",
    title: "Ειδικές διατάξεις",
    from: 106,
    to: 109,
  },
  {
    id: "revision",
    part: "Μέρος τέταρτο · Τμήμα Β΄",
    title: "Αναθεώρηση του Συντάγματος",
    from: 110,
    to: 110,
  },
  {
    id: "transitional",
    part: "Μέρος τέταρτο · Τμήμα Γ΄",
    title: "Μεταβατικές διατάξεις",
    from: 111,
    to: 119,
  },
  {
    id: "final",
    part: "Μέρος τέταρτο · Τμήμα Δ΄",
    title: "Ακροτελεύτια διάταξη",
    from: 120,
    to: 120,
  },
];

export const parts = [
  { id: "first", title: "Βασικές διατάξεις", sections: ["basics"] },
  { id: "second", title: "Δικαιώματα", sections: ["rights"] },
  {
    id: "third",
    title: "Οργάνωση της Πολιτείας",
    sections: [
      "state",
      "president",
      "parliament",
      "government",
      "justice",
      "administration",
    ],
  },
  {
    id: "fourth",
    title: "Τελικές διατάξεις",
    sections: ["special", "revision", "transitional", "final"],
  },
];

export const articleId = (article) =>
  article.title.match(/^Άρθρο\s+(\S+)/)[1].toLowerCase();
export const articleTitle = (article) =>
  article.title.split(" - ").slice(2).join(" - ");
export const sectionFor = (article) =>
  sections.find((section) => {
    const number = parseInt(articleId(article), 10);
    return number >= section.from && number <= section.to;
  });
export const normalize = (text) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

export function paragraphParts(text) {
  const number = text.match(/^(\s*\d+\.\s*)/)?.[0] || "";
  return { number, body: text.slice(number.length) };
}

export function searchArticles(articles, term) {
  const number = term.match(/^(?:αρθρο\s+)?(\d+[α-ω]?)$/)?.[1];
  if (number) return articles.filter((article) => articleId(article) === number);

  return articles.filter((article) =>
    normalize(`${article.title} ${article.content.join(" ")}`).includes(term),
  );
}

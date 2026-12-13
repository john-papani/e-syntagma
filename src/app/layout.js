import "./globals.css";
import { Inter, Noto_Serif } from "next/font/google";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

const inter = Inter({
  subsets: ["greek", "latin"],
  variable: "--font-interface",
  display: "swap",
});
const notoSerif = Noto_Serif({
  subsets: ["greek", "latin"],
  variable: "--font-editorial",
  display: "swap",
});

export const metadata = {
  title: "e-Syntagma",
  description:
    "Ανεξάρτητη ψηφιακή βιβλιοθήκη του Συντάγματος της Ελλάδας. Αναζήτηση, ευρετήριο και ανάγνωση των άρθρων.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="el" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try { if (localStorage.getItem("theme") === "dark") document.documentElement.dataset.theme = "dark"; } catch {}`,
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${notoSerif.variable} antialiased flex flex-col app-shell`}
      >
        <a href="#main-content" className="skip-link">
          Μετάβαση στο περιεχόμενο
        </a>
        <Navbar />

        <main id="main-content" tabIndex={-1} className="flex-1">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}

import "./globals.css";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import { IBM_Plex_Sans, Source_Serif_4 } from "next/font/google";

const interfaceFont = IBM_Plex_Sans({
  variable: "--font-interface",
  subsets: ["latin", "greek"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const editorialFont = Source_Serif_4({
  variable: "--font-editorial",
  subsets: ["latin", "greek"],
  display: "swap",
});

export const metadata = {
  title: {
    default: "Σύνταγμα της Ελλάδας · e-Syntagma",
    template: "%s · e-Syntagma",
  },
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
        className={`${interfaceFont.variable} ${editorialFont.variable} font-sans antialiased flex flex-col app-shell`}
      >
        <a href="#main-content" className="skip-link">
          Μετάβαση στο περιεχόμενο
        </a>
        <Navbar />

        <main id="main-content" tabIndex={-1} className="flex-1">
          {children}
        </main>

        {/* <Footer /> */}
      </body>
    </html>
  );
}

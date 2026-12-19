"use client";

import { useState } from "react";

function ToolIcon({ name }) {
  const paths = {
    copy: (
      <>
        <rect x="8" y="8" width="12" height="12" rx="1" />
        <path d="M16 8V4H4v12h4" />
      </>
    ),
    share: (
      <>
        <path d="M12 16V3m-5 5 5-5 5 5M5 13v7h14v-7" />
      </>
    ),
    print: (
      <>
        <path d="M7 8V3h10v5M7 17H4V9h16v8h-3M7 14h10v7H7z" />
        <path d="M17 11h.01" />
      </>
    ),
    smaller: (
      <>
        <path d="m3 18 5-12 5 12M5 14h6m5-2h6" />
      </>
    ),
    larger: (
      <>
        <path d="m2 18 5-12 5 12M4 14h6m5-2h7m-3.5-3.5v7" />
      </>
    ),
    focus: (
      <>
        <path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5M8 8h8v8H8z" />
      </>
    ),
  };
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function ToolButton({ label, icon, ...props }) {
  return (
    <button type="button" className="reader-tool" aria-label={label} {...props}>
      <ToolIcon name={icon} />
      <span className="reader-tooltip" aria-hidden="true">
        {label}
      </span>
    </button>
  );
}

export default function ArticleReader({
  sidebar,
  heading,
  children,
  navigation,
  text,
}) {
  const [size, setSize] = useState(16);
  const [focused, setFocused] = useState(false);
  const [message, setMessage] = useState("");

  async function copy(value, success) {
    try {
      await navigator.clipboard.writeText(value);
      setMessage(success);
    } catch {
      setMessage(
        "Η αντιγραφή δεν είναι διαθέσιμη. Επίλεξε το κείμενο ή αντέγραψε τη διεύθυνση από τον browser.",
      );
    }
  }
  async function share() {
    const url = window.location.href;
    if (!navigator.share) return copy(url, "Ο σύνδεσμος αντιγράφηκε.");
    try {
      await navigator.share({ title: document.title, url });
      setMessage("Η κοινοποίηση ολοκληρώθηκε.");
    } catch (error) {
      if (error.name !== "AbortError")
        await copy(url, "Ο σύνδεσμος αντιγράφηκε.");
    }
  }

  return (
    <div className={`reader-layout${focused ? " focus-reading" : ""}`}>
      {sidebar}
      <article
        className="reading-document"
        tabIndex={0}
        aria-label="Ανάγνωση άρθρου"
      >
        {heading}
        <div
          className="reading-toolbar"
          role="group"
          aria-label="Εργαλεία ανάγνωσης"
        >
          <ToolButton
            label="Αντιγραφή κειμένου"
            icon="copy"
            onClick={() => copy(text, "Το κείμενο του άρθρου αντιγράφηκε.")}
          />
          <ToolButton
            label="Κοινοποίηση ή αντιγραφή συνδέσμου"
            icon="share"
            onClick={share}
          />
          <ToolButton
            label="Εκτύπωση άρθρου"
            icon="print"
            onClick={() => window.print()}
          />
          <div
            className="text-size-controls"
            role="group"
            aria-label="Μέγεθος κειμένου"
          >
            <ToolButton
              label="Μικρότερο κείμενο"
              icon="smaller"
              disabled={size <= 8}
              onClick={() => setSize(size - 1)}
            />
            <output aria-live="polite" aria-label="Μέγεθος κειμένου">
              {size}px
            </output>
            <ToolButton
              label="Μεγαλύτερο κείμενο"
              icon="larger"
              disabled={size >= 24}
              onClick={() => setSize(size + 1)}
            />
          </div>
          <ToolButton
            label={focused ? "Έξοδος από ανάγνωση" : "Συγκεντρωμένη ανάγνωση"}
            icon="focus"
            aria-pressed={focused}
            onClick={() => setFocused(!focused)}
          />
        </div>
        <p className="toolbar-message" role="status">
          {message}
        </p>
        <div className="constitutional-text" style={{ fontSize: `${size}px` }}>
          {children}
        </div>
        {navigation}
      </article>
    </div>
  );
}

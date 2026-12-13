import Link from "next/link";

export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Διαδρομή σελίδας" className="breadcrumbs">
      <ol>
        {items.map((item, index) => (
          <li key={index}>
            {index > 0 && <span aria-hidden="true">/</span>}
            {item.href ? (
              <Link href={item.href}>{item.label}</Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

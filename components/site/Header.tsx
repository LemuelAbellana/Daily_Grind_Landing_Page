import Link from "next/link";
import { shop } from "@/config/shop";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

// All but Products fit on a phone, so there is no menu button to open.
const links = [
  { href: "/#gallery", label: "Cuts" },
  { href: "/#services", label: "Prices" },
  { href: "/#products", label: "Products", wide: true },
  { href: "/#visit", label: "Visit" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="wrap flex h-16 items-center gap-2 sm:gap-3">
        <Link
          href="/#top"
          className="inline-flex min-h-11 items-center"
          aria-label="Daily Grind, back to top"
        >
          <Logo className="h-8 md:h-9" />
        </Link>
        <nav aria-label="Main" className="ml-auto">
          <ul className="flex items-center sm:gap-4 md:gap-8">
            {links.map((l) => (
              <li key={l.href} className={l.wide ? "max-sm:hidden" : ""}>
                <Link
                  href={l.href}
                  className="inline-flex min-h-11 items-center font-display text-sm uppercase italic underline-offset-8 hover:underline max-sm:min-w-11 max-sm:justify-center max-sm:px-1.5"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2 md:ml-4">
          <ThemeToggle />
          <a
            href={shop.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary text-sm max-sm:hidden"
          >
            Directions
          </a>
        </div>
      </div>
    </header>
  );
}

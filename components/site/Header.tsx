import Link from "next/link";
import { shop } from "@/config/shop";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "/#services", label: "Services" },
  { href: "/#products", label: "Products" },
  { href: "/#visit", label: "Visit" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
        <Link
          href="/#top"
          className="inline-flex min-h-11 items-center"
          aria-label="Daily Grind, back to top"
        >
          <Logo className="h-9" />
        </Link>
        <nav aria-label="Main" className="ml-auto hidden md:block">
          <ul className="flex items-center gap-6">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex min-h-11 items-center font-display text-sm uppercase italic underline-offset-8 hover:underline"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2 md:ml-4">
          <ThemeToggle />
          <a
            href={shop.messenger}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary hidden text-sm sm:inline-flex"
          >
            Message
          </a>
        </div>
      </div>
    </header>
  );
}

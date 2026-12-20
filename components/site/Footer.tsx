import { shop } from "@/config/shop";
import Logo from "./Logo";

const socials = [
  { label: "Facebook", href: shop.facebook },
  { label: "Messenger", href: shop.messenger },
  { label: "Instagram", href: shop.instagram },
  { label: "TikTok", href: shop.tiktok },
].filter((s) => s.href);

// Hours, phone and directions live in the Visit section; the footer only carries brand, socials and the address line.
export default function Footer() {
  return (
    <footer className="border-t border-border pb-24 sm:pb-0">
      <div className="slash-divider" aria-hidden="true" />
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-4 py-12">
        <div>
          <Logo className="h-14" />
          <p className="mt-4 text-muted-foreground">{shop.tagline}</p>
        </div>
        <ul className="flex flex-wrap gap-x-6">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center underline"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="mx-auto max-w-6xl px-4 pb-8 text-sm text-muted-foreground">
        {shop.name}, {shop.address.street}, {shop.address.locality},{" "}
        {shop.address.city}. Walk-ins only.
      </p>
    </footer>
  );
}

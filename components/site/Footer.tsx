import { fullAddress, shop } from "@/config/shop";
import Logo from "./Logo";

const links = [
  { label: fullAddress, href: shop.mapUrl },
  { label: "Facebook", href: shop.facebook },
  { label: "Messenger", href: shop.messenger },
  { label: "Instagram", href: shop.instagram },
  { label: "TikTok", href: shop.tiktok },
].filter((l) => l.href);

// Hours and directions live in the Visit section; the footer signs off like a letter: goodbye, signature, where to find us.
export default function Footer() {
  return (
    // The bottom padding on phones clears the fixed bar (MobileBar), which grows with the iPhone safe area.
    <footer className="bg-foreground pb-[calc(4.5rem+env(safe-area-inset-bottom))] text-center text-background sm:pb-0">
      <div className="wrap flex flex-col items-center pt-14 pb-6 md:pt-24 md:pb-10">
        <div className="@container w-full">
          {/* The nudge centres the slanted line by eye: its "!" leans out to the right. */}
          <p
            lang="ceb"
            className="font-display text-[18.5cqi] leading-[0.9] sm:-translate-x-[0.06em] sm:text-[10.2cqi] sm:whitespace-nowrap"
          >
            {shop.bisaya.goodbye}
          </p>
        </div>
        <Logo className="mt-10 h-20 md:mt-14 md:h-28" />
        <p className="mt-4 text-lg md:mt-5 md:text-xl">{shop.tagline}</p>
        <ul className="mt-10 flex w-full flex-wrap justify-center gap-x-8 border-t border-background/20 pt-4 md:mt-16 md:pt-6">
          {links.map((l) => (
            <li key={l.label} className="max-sm:first:w-full">
              <a
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-lg font-semibold underline underline-offset-4 hover:no-underline focus-visible:outline-background"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

import Image from "next/image";
import LogoDraw from "@/components/site/LogoDraw";
import { shop } from "@/config/shop";
import { heroPhoto } from "@/data/gallery";
import { INTRO_MS } from "@/lib/intro";

export default function Hero() {
  return (
    <section
      id="top"
      data-sc-act="hero"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden"
    >
      <Image
        src={heroPhoto.src}
        alt=""
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        quality={80}
        className="-z-20 object-cover object-[50%_28%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/80 to-background/70 sm:bg-linear-to-r sm:from-background sm:via-background/85 sm:to-background/40 dark:via-background/65 dark:to-background/50 dark:sm:via-background/60 dark:sm:to-background/15"
      />
      <div
        data-hero-content
        className="mx-auto w-full max-w-6xl px-4 pt-12 pb-24 sm:pt-24 sm:pb-16"
      >
        <div>
          <LogoDraw className="h-16 w-auto sm:h-28" delay={INTRO_MS} />
          <p className="sr-only">{shop.tagline}</p>
        </div>
        {/* Phone line breaks are fixed (not left to wrapping) so the font swap does not shift layout (CLS). */}
        <h1
          id="hero-title"
          data-hero-reveal
          className="mt-6 text-[clamp(2.25rem,10vw,6rem)]"
        >
          Walk in.
          <br />
          No <br className="sm:hidden" />
          appointment.
        </h1>
        <p
          data-hero-reveal
          className="mt-6 flex flex-col items-start gap-x-4 gap-y-2 sm:flex-row sm:flex-wrap sm:items-center"
        >
          <span className="font-display text-6xl tabular-nums sm:text-7xl">
            ₱100
          </span>
          <span className="max-w-48 text-sm text-foreground">
            Every cut, every service. One barber, {shop.barber.name}.
          </span>
        </p>
        <div
          data-hero-reveal
          className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center"
        >
          <a
            href={shop.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Get directions
          </a>
          <a
            href={shop.messenger}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            Message on Messenger
          </a>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import Logo from "@/components/site/Logo";
import { OpenStatus } from "@/components/site/TodayHours";
import { shop } from "@/config/shop";
import { heroPhoto } from "@/data/gallery";

export default function Hero() {
  return (
    <section
      id="top"
      data-sc-act="hero"
      aria-labelledby="hero-title"
      // Phones: header (4rem) + hero + bottom bar (4rem) fill the first screen; the photo takes the height that is left.
      className="relative grid min-h-[calc(100svh-8rem)] grid-cols-1 grid-rows-[minmax(8rem,1fr)_auto] overflow-hidden md:flex md:min-h-[min(calc(100svh-4rem),60rem)] md:items-center"
    >
      <div
        data-hero-photo
        className="cut-frame relative ml-auto w-[90%] md:absolute md:inset-y-0 md:right-0 md:w-[47vw]"
      >
        <div>
          <Image
            src={heroPhoto.src}
            alt={heroPhoto.alt}
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 768px) 47vw, 90vw"
            quality={80}
            className="object-cover object-[50%_35%]"
          />
        </div>
      </div>
      <div className="wrap relative pt-5 pb-6 md:py-8">
        {/* Both lines are sized from the box (cqi) so they end at the same edge, stacked like the logo. */}
        <div className="@container md:w-[min(46vw,44rem)]">
          {/* Hidden from screen readers: the header link just above already says the name. */}
          <div
            data-hero-reveal
            aria-hidden="true"
            className="mb-4 flex md:mb-6"
          >
            <Logo className="ml-[2.1cqi] h-[clamp(4rem,10svh,5.5rem)] md:h-[clamp(5rem,14svh,8rem)]" />
          </div>
          <h1 id="hero-title" data-hero-reveal className="whitespace-nowrap">
            <span className="block text-[19.6cqi] leading-[0.86]">
              Walk in.
            </span>
            <span className="block text-[9.8cqi] leading-none">
              No appointment.
            </span>
          </h1>
        </div>
        {/* One lockup: the three lines stand as tall as the price. One font size drives both. */}
        <p
          data-hero-reveal
          className="mt-5 flex items-center gap-[0.22em] font-display text-[length:min(15vw,4.5rem)] whitespace-nowrap md:mt-8 md:text-[length:min(8vw,6rem)]"
        >
          <span className="leading-none tabular-nums">₱{shop.pricePhp}</span>
          <span className="text-[0.27em] leading-[0.95] tracking-normal">
            Every cut,
            <br />
            every service.
            <br />
            One barber, {shop.barber.name}.
          </span>
        </p>
        <p
          data-hero-reveal
          className="mt-5 flex flex-wrap gap-x-6 gap-y-1 md:mt-8 md:text-lg"
        >
          <OpenStatus />
          {/* Own line on phones: the status fills in after load, and a long one would push this down. */}
          <span className="max-sm:w-full">
            {shop.address.street}, {shop.address.locality}
          </span>
        </p>
        {/* Phones already have both actions in the bottom bar. */}
        <div data-hero-reveal className="mt-8 hidden flex-wrap gap-3 sm:flex">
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

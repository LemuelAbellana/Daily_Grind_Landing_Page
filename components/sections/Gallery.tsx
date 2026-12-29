import Link from "next/link";
import { Fragment } from "react";
import { shop } from "@/config/shop";
import { gallery, ownCuts } from "@/data/gallery";
import Carousel from "@/components/site/Carousel";
import StyleTile from "./StyleTile";

const pairs = ownCuts.flatMap((_, i) =>
  i % 2 ? [] : [ownCuts.slice(i, i + 2)],
);
// Wide screens: as tall as fits under the sticky header, but never flatter than 40vw, or the crop cuts off faces.
const photoBox =
  "aspect-square max-h-[44rem] w-full md:aspect-2/1 md:max-h-[max(40vw,calc(100svh-5rem))]";

/** Niko's real cuts, edge to edge, two per slide, split by the logo's slash. */
export function OwnCuts({ first = false }: { first?: boolean }) {
  return (
    <Carousel label={`Cuts by ${shop.barber.name}`} photoBox={photoBox}>
      {pairs.map((pair, slide) => (
        <Fragment key={slide}>
          <ul data-cut className={`cut-pair ${photoBox}`}>
            {pair.map((p) => (
              <StyleTile key={p.src} p={p} own first={first && slide === 0} />
            ))}
          </ul>
          <ul className="wrap mt-5 grid grid-cols-2 gap-6">
            {pair.map((p) => (
              <li key={p.src}>
                <h3
                  data-wipe
                  className="text-2xl leading-none md:text-5xl lg:text-6xl"
                >
                  {p.name}
                </h3>
                <p
                  data-wipe
                  className="mt-3 font-display text-base leading-snug normal-case md:mt-4 md:text-2xl md:leading-snug"
                >
                  {p.detail}
                </p>
              </li>
            ))}
          </ul>
        </Fragment>
      ))}
    </Carousel>
  );
}

export default function Gallery() {
  return (
    <section
      id="gallery"
      data-sc-act="gallery"
      aria-labelledby="gallery-title"
      className="py-14 md:py-28"
    >
      <div className="wrap mb-8 flex flex-wrap items-end justify-between gap-6 md:mb-10">
        <h2
          id="gallery-title"
          data-wipe
          className="text-5xl md:text-7xl lg:text-8xl"
        >
          Cut by {shop.barber.name}
        </h2>
        <a
          href={shop.facebook}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline max-md:hidden"
        >
          See more on Facebook
        </a>
      </div>
      <OwnCuts />
      {/* Phones: the photos come first, so the same link sits under them instead. */}
      <div className="wrap mt-6 md:hidden">
        <a
          href={shop.facebook}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline max-sm:w-full"
        >
          See more on Facebook
        </a>
      </div>
      <div className="wrap mt-14 grid gap-x-12 gap-y-6 md:mt-20 lg:grid-cols-[1fr_2.6fr] lg:grid-rows-[auto_1fr]">
        <div>
          <h3 data-wipe className="text-3xl md:text-4xl">
            Need an idea?
          </h3>
          <p data-reveal className="mt-4 max-w-md text-lg">
            Show {shop.barber.name} a photo of the cut you want. These are
            sample photos, not cuts from the shop.
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-2 md:grid-cols-4 lg:col-start-2 lg:row-span-2">
          {gallery.map((p) => (
            <StyleTile key={p.src} p={p} />
          ))}
        </ul>
        <Link
          href="/styles"
          className="btn btn-outline justify-self-start max-sm:w-full lg:col-start-1 lg:row-start-2 lg:self-start"
        >
          View all styles
        </Link>
      </div>
    </section>
  );
}

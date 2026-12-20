import Link from "next/link";
import { shop } from "@/config/shop";
import { gallery } from "@/data/gallery";
import StyleTile from "./StyleTile";

export default function Gallery() {
  return (
    <section
      id="gallery"
      data-sc-act="gallery"
      aria-labelledby="gallery-title"
      className="border-t border-border"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div data-reveal className="max-w-2xl">
            <h2 id="gallery-title" className="text-5xl sm:text-6xl">
              Style examples
            </h2>
          </div>
          <div data-reveal className="flex flex-wrap gap-3">
            <Link href="/styles" className="btn btn-primary">
              View all styles
            </Link>
            <a
              href={shop.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              See more on Facebook
            </a>
          </div>
        </div>
        <ul
          data-reveal-stagger
          className="mt-10 grid grid-cols-2 gap-2 sm:gap-4 lg:grid-cols-3"
        >
          {gallery.map((p) => (
            <StyleTile key={p.src} p={p} />
          ))}
        </ul>
      </div>
    </section>
  );
}

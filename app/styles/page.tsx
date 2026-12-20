import type { Metadata } from "next";
import Link from "next/link";
import StyleTile from "@/components/sections/StyleTile";
import { allStyles, styleNames, type Style } from "@/data/gallery";
import Motion from "@/components/site/Motion";

export const metadata: Metadata = {
  title: "Style examples",
  description:
    "Fades, regular cuts, beard trims, designs and combos at Daily Grind, Tugbok, Davao City.",
};

export default function StylesPage() {
  const groups = (Object.keys(styleNames) as Style[]).map((s) => ({
    s,
    photos: allStyles.filter((p) => p.style === s),
  }));
  return (
    <main id="main">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:py-28">
        <Link href="/" className="btn btn-outline">
          Back to home
        </Link>
        <div data-reveal className="mt-10 max-w-2xl">
          <h1 className="text-5xl sm:text-6xl">Style examples</h1>
        </div>
        {groups.map(({ s, photos }) => (
          <section key={s} aria-labelledby={`style-${s}`} className="mt-14">
            <h2 id={`style-${s}`} data-reveal className="text-3xl sm:text-4xl">
              {styleNames[s]}
            </h2>
            <ul
              data-reveal-stagger
              className="mt-6 grid grid-cols-2 gap-2 sm:gap-4 lg:grid-cols-3"
            >
              {photos.map((p) => (
                <StyleTile key={p.src} p={p} />
              ))}
            </ul>
          </section>
        ))}
      </div>
      <Motion />
    </main>
  );
}

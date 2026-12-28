import type { Metadata } from "next";
import Link from "next/link";
import { OwnCuts } from "@/components/sections/Gallery";
import StyleTile from "@/components/sections/StyleTile";
import { allStyles, styleNames, type Style } from "@/data/gallery";
import Motion from "@/components/site/Motion";

export const metadata: Metadata = {
  title: "Style examples",
  description:
    "Fades, regular cuts, beard trims, designs and combos at Daily Grind, Tugbok, Davao City.",
};

export default function StylesPage() {
  const groups = (Object.keys(styleNames) as Style[])
    .filter((s) => s !== "mullet") // Nico's own cuts lead the page instead
    .map((s) => ({ s, photos: allStyles.filter((p) => p.style === s) }));
  return (
    <main id="main" className="pt-6 pb-14 md:py-16">
      <div className="wrap">
        <Link href="/" className="btn btn-outline">
          Back to home
        </Link>
        <h1 className="mt-8 text-5xl md:mt-10 md:text-7xl lg:text-8xl">
          Style examples
        </h1>
      </div>
      <section aria-labelledby="style-own" className="mt-8 md:mt-12">
        <h2 id="style-own" className="wrap mb-4 text-3xl md:mb-6 md:text-4xl">
          Cut by Nico
        </h2>
        <OwnCuts first />
      </section>
      <div className="wrap">
        <p className="mt-14 max-w-xl text-lg md:mt-20 md:text-xl">
          The rest are sample photos, not cuts from the shop. Show Nico the one
          you want.
        </p>
        {/* Ten photos fill two rows of five on laptops; each group is as wide as its photo count. */}
        <div className="mt-8 space-y-10 md:mt-12 md:space-y-12 lg:grid lg:grid-cols-5 lg:space-y-0 lg:gap-x-2 lg:gap-y-12">
          {groups.map(({ s, photos }) => (
            <section
              key={s}
              aria-labelledby={`style-${s}`}
              style={{ gridColumn: `span ${photos.length}` }}
              className="flex flex-col"
            >
              <h2
                id={`style-${s}`}
                className="mb-4 text-2xl lg:flex lg:min-h-[2lh] lg:items-end"
              >
                {styleNames[s]}
              </h2>
              <ul
                style={{ "--n": photos.length } as React.CSSProperties}
                className="grid grid-cols-2 gap-2 lg:grid-cols-[repeat(var(--n),1fr)]"
              >
                {photos.map((p, i) => (
                  <StyleTile
                    key={p.src}
                    p={p}
                    wide={i === 0 && photos.length % 2 === 1}
                  />
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
      <Motion />
    </main>
  );
}

import Image from "next/image";
import { shop } from "@/config/shop";

export default function Nico() {
  return (
    <section
      id="nico"
      data-sc-act="nico"
      aria-labelledby="nico-title"
      className="mx-auto max-w-6xl px-4 py-20 sm:py-28"
    >
      <div className="grid items-center gap-10 md:grid-cols-[2fr_3fr]">
        {/* Same photo in a black shirt (dark mode) and a white shirt (light mode); the hidden one is never downloaded. */}
        <div
          data-reveal
          className="overflow-hidden rounded-sm border border-border bg-card"
        >
          {[
            { shirt: "black", show: "hidden dark:block" },
            { shirt: "white", show: "dark:hidden" },
          ].map(({ shirt, show }) => (
            <Image
              key={shirt}
              src={`/images/nico/nico-${shirt}-1280.webp`}
              alt={`${shop.barber.name}, barber and owner of Daily Grind`}
              width={1280}
              height={1791}
              sizes="(min-width: 768px) 40vw, 100vw"
              quality={80}
              className={`h-auto w-full ${show}`}
            />
          ))}
        </div>
        <div>
          <p className="text-sm font-semibold tracking-widest text-muted-foreground uppercase">
            Meet your barber
          </p>
          <h2 id="nico-title" data-reveal className="mt-2 text-5xl sm:text-6xl">
            {shop.barber.name}
          </h2>
          <div data-reveal className="mt-6 max-w-prose space-y-4 text-lg">
            {/* TODO confirm with Nico: his own words about himself and the shop */}
            <p>
              Daily Grind is {shop.barber.name}&apos;s new shop on{" "}
              {shop.address.street}, {shop.address.locality}. One chair, one
              barber, so every cut gets his full attention.
            </p>
            <p className="text-muted-foreground">
              Clean fades, sharp line-ups and simple shaved designs. Come in,
              wait your turn, leave fresh.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

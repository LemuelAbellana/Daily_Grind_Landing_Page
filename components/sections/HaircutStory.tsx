import Image from "next/image";

const steps = ["Clean base", "Sharp fade", "Finished with product"];

// No pin or scrub (owner found that pointless); it uses the page's normal entrance motion instead.
export default function HaircutStory() {
  return (
    <section
      id="story"
      data-sc-act="story"
      aria-labelledby="story-title"
      className="border-t border-border"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-4 py-20 sm:py-28 md:grid-cols-[1fr_auto] md:gap-16">
        <div>
          <h2 id="story-title" className="text-4xl md:text-6xl">
            Built layer by layer
          </h2>
          <ol
            data-reveal-stagger
            className="mt-4 flex flex-wrap gap-x-5 gap-y-1 md:mt-8 md:flex-col md:gap-3"
          >
            {steps.map((step) => (
              <li
                key={step}
                className="font-display text-base uppercase italic md:text-2xl"
              >
                <span aria-hidden="true" className="mr-2 font-sans not-italic">
                  /
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>
        <div
          data-reveal
          className="relative mx-auto aspect-4/5 h-[min(50svh,560px)] overflow-hidden rounded-md border border-border md:h-[min(72svh,640px)]"
        >
          <Image
            src="/images/services/mullet-1-1280.webp"
            alt="Side view of a textured mullet with a faded temple, cut at Daily Grind"
            fill
            sizes="(min-width: 768px) 512px, 80vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

import { TodayHours } from "@/components/site/TodayHours";
import { shop } from "@/config/shop";

export default function WalkIn() {
  // "Walk-ins only" and "first come, first served" live in the intro copy, so the card holds only the practical facts.
  const facts = [
    { label: "Today", value: <TodayHours /> },
    { label: "Cut time", value: shop.cutTime },
    { label: "Quiet times", value: shop.quietTimes },
    { label: "Pay", value: shop.payments.join(" or ") },
  ];
  return (
    <section
      id="walk-in"
      data-sc-act="walk-in"
      aria-labelledby="walk-in-title"
      className="border-y border-border bg-card"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:py-24 md:grid-cols-[1.1fr_1fr] md:gap-16">
        <div>
          <p className="slash text-xs font-semibold tracking-widest text-muted-foreground uppercase">
            How it works
          </p>
          <h2
            id="walk-in-title"
            className="mt-4 text-4xl leading-[0.95] sm:text-5xl lg:text-6xl"
          >
            {shop.bisaya}
          </h2>
          <p data-reveal className="mt-6 max-w-md text-lg sm:text-xl">
            No appointments, no booking. {shop.barber.name} is the only barber,
            so it&apos;s first come, first served.
          </p>
        </div>
        <dl
          data-reveal-stagger
          className="divide-y divide-border rounded-md border border-border bg-background px-5 sm:px-7"
        >
          {facts.map((f) => (
            <div
              key={f.label}
              className="flex items-baseline justify-between gap-6 py-4 sm:py-5"
            >
              <dt className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                {f.label}
              </dt>
              <dd className="text-right text-lg font-semibold tabular-nums first-letter:uppercase sm:text-xl">
                {f.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

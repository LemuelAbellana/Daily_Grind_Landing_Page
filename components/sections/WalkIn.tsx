import { Fragment } from "react";
import { TodayHours } from "@/components/site/TodayHours";
import { shop } from "@/config/shop";
import { services } from "@/data/services";

export default function WalkIn() {
  const minutes = services.map((s) => s.minutes);
  const facts = [
    { label: "Today", value: <TodayHours /> },
    {
      label: "Cut time",
      value: `${Math.min(...minutes)} to ${Math.max(...minutes)} min`,
    },
    { label: "Quiet times", value: shop.quietTimes },
    { label: "Pay with", value: shop.payments.join(" or ") },
    { label: "Queue", value: "First come, first served" },
  ];
  return (
    <section
      id="walk-in"
      data-sc-act="walk-in"
      aria-labelledby="walk-in-title"
      className="bg-foreground text-background"
    >
      <div className="wrap py-14 md:py-20">
        <div className="@container">
          <h2
            id="walk-in-title"
            lang="ceb"
            data-wipe
            className="text-[15cqi] sm:text-[9.2cqi]"
          >
            {/* Lines break between words only, never at the hyphen in "pag-uli". */}
            {shop.bisaya.promise.split(" ").map((word) => (
              <Fragment key={word}>
                <span className="whitespace-nowrap">{word}</span>{" "}
              </Fragment>
            ))}
          </h2>
        </div>
        <p className="mt-5 max-w-xl text-lg md:mt-6 md:text-xl">
          That second look in the mirror after a good cut? That&apos;s what you
          come here for.
        </p>
        <dl className="mt-8 md:mt-14 md:grid md:grid-cols-3 md:gap-x-6 md:gap-y-8 xl:grid-cols-[repeat(5,auto)] xl:justify-between">
          {facts.map((f) => (
            <div
              key={f.label}
              className="grid grid-cols-[7rem_1fr] items-baseline border-t border-background/20 py-3 max-md:last:border-b md:block md:border-0 md:p-0 md:last:col-span-2 xl:last:col-span-1"
            >
              <dt className="text-background/70">{f.label}</dt>
              <dd className="text-lg font-semibold tabular-nums first-letter:uppercase md:mt-1 md:text-2xl">
                {f.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

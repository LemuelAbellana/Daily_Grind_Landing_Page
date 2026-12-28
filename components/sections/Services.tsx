import { shop } from "@/config/shop";
import { services } from "@/data/services";
import ServiceRow from "./ServiceRow";

export default function Services() {
  return (
    <section
      id="services"
      data-sc-act="services"
      aria-labelledby="services-title"
      className="border-t border-border bg-card py-14 md:py-28"
    >
      <div className="wrap grid gap-8 md:gap-10 lg:grid-cols-[5fr_6fr] lg:gap-16">
        <div className="@container">
          <h2 id="services-title" data-wipe>
            <span className="block text-[11cqi]">Every service</span>{" "}
            <span className="block text-[32cqi] leading-[0.9] tabular-nums">
              ₱{shop.pricePhp}
            </span>
          </h2>
          <p className="mt-4 max-w-sm text-lg md:mt-6">
            One price for everything on the list. Tap a service for details and
            a sample photo.
          </p>
        </div>
        <ul className="border-t border-border">
          {services.map((s) => (
            <ServiceRow key={s.id} service={s} />
          ))}
        </ul>
      </div>
    </section>
  );
}

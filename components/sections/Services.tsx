import { services } from "@/data/services";
import ServiceRow from "./ServiceRow";

export default function Services() {
  return (
    <section
      id="services"
      data-sc-act="services"
      aria-labelledby="services-title"
      className="mx-auto max-w-4xl px-4 py-20 sm:py-28"
    >
      <div data-reveal className="max-w-2xl">
        <h2 id="services-title" className="text-5xl sm:text-6xl">
          Services
        </h2>
        <p className="mt-4 max-w-xl text-lg text-foreground sm:text-xl">
          Every service ₱100. Tap a service for details and a style example.
        </p>
      </div>
      <ul data-reveal-stagger className="mt-10 border-t border-border">
        {services.map((s) => (
          <ServiceRow key={s.id} service={s} />
        ))}
      </ul>
    </section>
  );
}

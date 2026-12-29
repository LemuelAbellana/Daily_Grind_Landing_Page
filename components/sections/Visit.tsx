import Image from "next/image";
import { OpenStatus, TodayTag } from "@/components/site/TodayHours";
import { fullAddress, shop } from "@/config/shop";
import { shopPhotos } from "@/data/gallery";
import { formatTime } from "@/lib/hours";

export function HoursTable() {
  return (
    <table className="w-full text-left md:text-lg">
      <caption className="sr-only">Opening hours</caption>
      <tbody>
        {shop.hours.map((h) => (
          <tr
            key={h.label}
            className="border-b border-border has-data-today:border-foreground has-data-today:font-semibold"
          >
            <th scope="row" className="py-3 pr-3 font-semibold">
              <span className="mr-2 whitespace-nowrap">{h.label}</span>{" "}
              <TodayTag label={h.label} />
            </th>
            <td className="py-3 text-right whitespace-nowrap tabular-nums">
              {formatTime(h.open)} to {formatTime(h.close)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function Visit() {
  return (
    <section
      id="visit"
      data-sc-act="visit"
      aria-labelledby="visit-title"
      className="border-t border-border"
    >
      <ul
        data-cut
        className="w-full space-y-2 overflow-hidden [--split:66%] md:cut-pair md:aspect-3/1 md:space-y-0"
      >
        {shopPhotos.map((p, i) => (
          // Phones show the shop front only: it is what you look for, and the address follows right away.
          <li
            key={p.src}
            className={`relative aspect-2/1 overflow-hidden ${i ? "max-md:hidden" : ""}`}
          >
            <Image
              src={p.src}
              alt={p.alt}
              fill
              sizes="(min-width: 768px) 70vw, 100vw"
              quality={80}
              className={`object-cover ${i ? "object-[75%_50%]" : ""}`}
            />
          </li>
        ))}
      </ul>
      <div className="wrap grid gap-10 py-14 md:grid-cols-[7fr_5fr] md:gap-16 md:py-24">
        <div className="@container">
          <h2
            id="visit-title"
            data-wipe
            className="text-[min(16cqi,6rem)] leading-[0.95]"
          >
            Find us on{" "}
            <span className="whitespace-nowrap">{shop.address.street}</span>
          </h2>
          <address className="mt-6 text-xl text-balance not-italic md:text-2xl">
            <strong className="block font-semibold">{shop.name}</strong>
            {fullAddress}, {shop.address.region}
          </address>
          <p className="mt-3 text-lg text-muted-foreground">
            {shop.landmark ||
              "Look for the striped sign. Lost? Message us and we'll guide you."}
          </p>
          {/* On phones the fixed bottom bar already holds Directions and Message, so only the call button shows there. */}
          <div className="flex flex-wrap gap-3 sm:mt-8">
            <a
              href={shop.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary max-sm:hidden"
            >
              Get directions
            </a>
            <a
              href={shop.messenger}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline max-sm:hidden"
            >
              Message on Messenger
            </a>
            {shop.phone && (
              <a
                href={`tel:${shop.phoneIntl}`}
                className="btn btn-outline max-sm:mt-6 max-sm:w-full"
              >
                Call {shop.phone}
              </a>
            )}
          </div>
        </div>
        <div>
          <h3 className="text-3xl md:text-4xl">Hours</h3>
          <p className="mt-3 mb-3 text-xl md:mt-4 md:mb-5 md:text-lg">
            <OpenStatus />
          </p>
          <HoursTable />
        </div>
      </div>
      {/* Dark mode: inverted for a dark map, hues turned back so the pin stays red.
          Chrome's phone preview draws it at a fraction of its size (a Chrome bug with any outside frame); real screens are fine. */}
      <iframe
        src={shop.mapEmbedUrl}
        title={`Google map showing ${shop.name} on ${shop.address.street}`}
        loading="lazy"
        referrerPolicy="no-referrer"
        className="h-88 w-full border-t border-border bg-card md:h-112 dark:[filter:invert(0.93)_hue-rotate(180deg)]"
      />
    </section>
  );
}

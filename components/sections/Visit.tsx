import { fullAddress, shop } from "@/config/shop";
import { formatTime } from "@/lib/hours";

export function HoursTable() {
  return (
    <table className="w-full max-w-sm text-left">
      <caption className="sr-only">Opening hours</caption>
      <tbody>
        {shop.hours.map((h) => (
          <tr key={h.label} className="border-b border-border">
            <th scope="row" className="py-2 pr-6 font-semibold">
              {h.label}
            </th>
            <td className="py-2 tabular-nums">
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
      className="border-t border-border bg-card"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:py-28 md:grid-cols-2">
        <div>
          <h2 id="visit-title" data-reveal className="text-5xl sm:text-6xl">
            Visit
          </h2>
          <address data-reveal className="mt-6 text-xl not-italic">
            {fullAddress}
            <br />
            {shop.address.region}
          </address>
          <p className="mt-3 text-muted-foreground">
            {shop.landmark ||
              "Landmark directions coming soon. Ask us on Messenger if you get lost."}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={shop.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Get directions
            </a>
            <a
              href={shop.messenger}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              Messenger
            </a>
          </div>
        </div>
        <div data-reveal>
          <h3 className="text-2xl">Hours</h3>
          <div className="mt-4">
            <HoursTable />
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            {shop.walkInNote}
          </p>
          <ul className="mt-8">
            <li>
              <a
                href={`tel:${shop.phoneIntl}`}
                className="inline-flex min-h-11 items-center font-semibold underline"
              >
                Call {shop.phone}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

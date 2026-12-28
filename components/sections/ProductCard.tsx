import Image from "next/image";
import { messengerLink } from "@/config/shop";
import { products, type Product } from "@/data/products";
import Meters from "./Meters";

// Zooms the four stock photos so every jar is about the same size and centred. Nico's own photos are shown as they are.
const STOCK_CROP: Record<Product["type"], string> = {
  wax: "object-[50%_62%] scale-105",
  paste: "object-[50%_50%] scale-170 origin-[55%_50%]",
  pomade: "object-[30%_50%] scale-125",
  clay: "object-[50%_55%] scale-200 origin-[50%_50%]",
};

/** One note per list: the stock photos show other brands. */
export function SamplePhotoNote() {
  if (!products.some((p) => p.imageIsStock)) return null;
  return (
    <p className="mt-3 text-sm text-muted-foreground">
      Sample photos. The brand in the shop may differ.
    </p>
  );
}

/** One product. On phones a compact row with Reserve beside the name, wider screens a column.
    `details` adds how to use it and if it is in, for /products. */
export default function ProductCard({
  p,
  details = false,
}: {
  p: Product;
  details?: boolean;
}) {
  const Name = details ? "h2" : "h3";
  return (
    <li className="grid grid-cols-[clamp(4.25rem,22vw,5.5rem)_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 max-sm:border-t max-sm:border-border max-sm:py-4 sm:flex sm:flex-col sm:items-stretch sm:gap-0">
      <div className="[container-type:size] max-sm:row-span-2 max-sm:h-full sm:aspect-square">
        <div className="relative h-full overflow-hidden [clip-path:polygon(calc(100cqh*tan(12deg))_0,100%_0,calc(100%-100cqh*tan(12deg))_100%,0_100%)]">
          <Image
            src={p.image.src}
            alt={p.image.alt}
            fill
            // Bigger than the frame because the crops zoom in.
            sizes="(max-width: 639px) 176px, (max-width: 1023px) 80vw, 40vw"
            quality={80}
            className={`object-cover ${p.imageIsStock ? STOCK_CROP[p.type] : ""}`}
          />
        </div>
      </div>
      <Name className="text-xl sm:mt-5 sm:mb-5 sm:text-4xl">{p.name}</Name>
      <div className="max-sm:col-span-2 max-sm:col-start-2">
        <Meters p={p} />
      </div>
      {details ? (
        <div className="max-sm:col-span-full max-sm:mt-1 sm:mt-5">
          <p>{p.howToUse}</p>
          <p className="mt-1 font-semibold tabular-nums sm:mt-5">
            {p.inStock ? "Available in shop" : "Ask Nico if it's in"}.{" "}
            {p.pricePhp ? `₱${p.pricePhp}` : "Ask for the price"}.
          </p>
        </div>
      ) : (
        p.pricePhp && (
          <p className="font-semibold tabular-nums max-sm:col-span-2 max-sm:col-start-2 sm:mt-5">
            ₱{p.pricePhp}
          </p>
        )
      )}
      <a
        href={messengerLink(
          `Hi Nico, pa-reserve ko ug ${p.name.toLowerCase()}`,
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-outline max-sm:col-start-3 max-sm:row-start-1 max-sm:px-4 sm:mt-6 sm:self-start"
      >
        Reserve <span className="sr-only">{p.name.toLowerCase()}</span>
      </a>
    </li>
  );
}

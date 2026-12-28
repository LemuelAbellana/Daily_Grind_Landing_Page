import Link from "next/link";
import { products } from "@/data/products";
import ProductCard, { SamplePhotoNote } from "./ProductCard";

export default function Products() {
  return (
    <section
      id="products"
      data-sc-act="products"
      aria-labelledby="products-title"
      className="border-t border-border bg-card py-14 md:py-28"
    >
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2
              id="products-title"
              data-wipe
              className="text-5xl md:text-7xl lg:text-8xl"
            >
              The shelf
            </h2>
            <p className="mt-4 max-w-xl text-lg md:mt-5 md:text-xl">
              Styling products Nico uses and sells. Reserve on Messenger, pay
              when you pick it up.
              {products.some((p) => !p.pricePhp) && " Message Nico for prices."}
            </p>
            <SamplePhotoNote />
          </div>
          <Link href="/products" className="btn btn-outline max-sm:hidden">
            How to use each one
          </Link>
        </div>
        <ul className="mt-6 grid gap-x-10 sm:mt-14 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </ul>
        {/* Phones get the products first, then this link; the one above is hidden there. */}
        <Link
          href="/products"
          className="btn btn-outline mt-4 w-full sm:hidden"
        >
          How to use each one
        </Link>
      </div>
    </section>
  );
}

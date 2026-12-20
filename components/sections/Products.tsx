import Link from "next/link";
import { products } from "@/data/products";
import ProductCard from "./ProductCard";

export default function Products() {
  return (
    <section
      id="products"
      data-sc-act="products"
      aria-labelledby="products-title"
      className="border-t border-border"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div data-reveal className="max-w-2xl">
            <h2 id="products-title" className="text-5xl sm:text-6xl">
              The shelf
            </h2>
            <p className="mt-4 max-w-xl text-lg text-foreground sm:text-xl">
              Styling products Nico uses and sells. Reserve on Messenger, pay
              when you pick it up.
            </p>
          </div>
          <div data-reveal className="flex flex-wrap gap-3">
            <Link href="/products" className="btn btn-outline">
              View all products
            </Link>
          </div>
        </div>
        <ul
          data-reveal-stagger
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {products.slice(0, 3).map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </ul>
      </div>
    </section>
  );
}

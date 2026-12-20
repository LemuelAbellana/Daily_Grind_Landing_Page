import type { Metadata } from "next";
import Link from "next/link";
import ProductCard from "@/components/sections/ProductCard";
import { products } from "@/data/products";
import Motion from "@/components/site/Motion";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Every styling product on Nico's shelf at Daily Grind, with hold and shine compared. Reserve on Messenger.",
};

export default function ProductsPage() {
  return (
    <main id="main" className="mx-auto max-w-6xl px-4 py-20 sm:py-28">
      <Link href="/" className="btn btn-outline">
        Back to home
      </Link>
      <div data-reveal className="mt-10 max-w-2xl">
        <h1 className="text-5xl sm:text-6xl">All products</h1>
        <p className="mt-4 max-w-xl text-lg sm:text-xl">
          Everything on Nico&apos;s shelf. Reserve on Messenger, pay when you
          pick it up.
        </p>
      </div>
      <ul
        data-reveal-stagger
        className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {products.map((p) => (
          <ProductCard key={p.id} p={p} />
        ))}
      </ul>
      <h2 className="mt-16 text-3xl sm:text-4xl">Compare hold and shine</h2>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-96 border-collapse text-left">
          <caption className="sr-only">Hold and shine for each product</caption>
          <thead>
            <tr className="border-b border-foreground">
              <th scope="col" className="py-3 pr-4">
                Product
              </th>
              <th scope="col" className="py-3 pr-4">
                Hold (1 to 5)
              </th>
              <th scope="col" className="py-3">
                Shine
              </th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b border-border">
                <th scope="row" className="py-3 pr-4 font-semibold">
                  {p.name}
                </th>
                <td className="py-3 pr-4 tabular-nums">{p.hold}</td>
                <td className="py-3 capitalize">{p.shine}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Motion />
    </main>
  );
}

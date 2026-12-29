import type { Metadata } from "next";
import Link from "next/link";
import ProductCard, {
  SamplePhotoNote,
} from "@/components/sections/ProductCard";
import { products } from "@/data/products";
import Motion from "@/components/site/Motion";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Every styling product on Niko's shelf at Daily Grind, with hold and shine compared. Reserve on Messenger.",
};

export default function ProductsPage() {
  return (
    <main id="main" className="wrap py-6 md:py-16">
      <Link href="/" className="btn btn-outline">
        Back to home
      </Link>
      <div className="mt-8 md:mt-10">
        <h1 className="text-5xl md:text-7xl lg:text-8xl">All products</h1>
        <p className="mt-4 max-w-xl text-lg sm:text-xl">
          Everything on Niko&apos;s shelf. Reserve on Messenger, pay when you
          pick it up.
        </p>
        <SamplePhotoNote />
      </div>
      <ul className="mt-6 grid gap-x-8 sm:mt-12 sm:grid-cols-2 sm:gap-y-16 lg:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} p={p} details />
        ))}
      </ul>
      <h2 className="mt-12 text-3xl md:mt-20 md:text-4xl">
        Compare hold and shine
      </h2>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full border-collapse text-left">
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

import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { allStyles, gallery, heroPhoto, shopPhotos } from "@/data/gallery";
import { products } from "@/data/products";
import { services } from "@/data/services";

const paths = [
  ...services.flatMap((s) => (s.photo ? [s.photo.src] : [])),
  ...products.map((p) => p.image.src),
  ...gallery.map((p) => p.src),
  ...allStyles.map((p) => p.src),
  heroPhoto.src,
  ...shopPhotos.map((p) => p.src),
];

describe("photos", () => {
  it.each(paths)("%s exists in public/", (src) => {
    expect(existsSync(join(process.cwd(), "public", src))).toBe(true);
  });

  it("never uses kids-* photos", () => {
    expect(paths.filter((p) => p.includes("kids-"))).toEqual([]);
  });

  it("names every style photo and credits the stock ones", () => {
    for (const p of [...gallery, ...allStyles]) {
      expect(p.name).toBeTruthy();
      expect(p.detail).toBeTruthy();
      if (p.style !== "mullet") expect(p.creditUrl).toMatch(/^https:/);
    }
  });
});
